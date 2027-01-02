import type { Color } from '@deck.gl/core'
import { MaskExtension, PathStyleExtension } from '@deck.gl/extensions'
import { TileLayer } from '@deck.gl/geo-layers'
import { BitmapLayer, PathLayer, SolidPolygonLayer } from '@deck.gl/layers'
import type {
  FeatureCollection,
  Polygon,
  MultiPolygon,
  MultiLineString,
  Position,
} from 'geojson'

// biome-ignore-start lint/style/noMagicNumbers: RGB channels and dash pattern.
const TILE_TINT: Color = [255, 251, 242]
const OUTSIDE_SHADE: Color = [33, 77, 69, 59]
const BOUNDARY_COLOR: Color = [24, 98, 80]
const TRAIL_CASING_COLOR: Color = [255, 255, 255, 170]
const TRAIL_COLOR: Color = [122, 40, 92]
const ROAD_CASING_COLOR: Color = [90, 61, 12]
const ROAD_COLOR: Color = [255, 198, 41]
const UNPAVED_CASING_COLOR: Color = [255, 255, 255]
const UNPAVED_COLOR: Color = [143, 74, 31]
const TRAIL_DASH = [6, 4]
// biome-ignore-end lint/style/noMagicNumbers: RGB channels and dash pattern.
const TILE_DESATURATION = 0.35
const MINOR_ROAD_WIDTH = 2
const MAIN_ROAD_WIDTH = 3.5
const ROAD_CASING_EXTRA_WIDTH = 2.5
const TRAIL_WIDTH = 1.6
const TRAIL_CASING_WIDTH = 3
const BOUNDARY_WIDTH = 1.6
// The shade reaches this many degrees from the park in every direction.
const SHADE_REACH = 80

type Road = {
  path: Position[]
  name: string | null
  minor: boolean
  unpaved: boolean
}
type Trail = { path: Position[]; name: string }
const roadPath = (road: Road) => road.path as [number, number][]
const roadWidth = (road: Road) =>
  road.minor ? MINOR_ROAD_WIDTH : MAIN_ROAD_WIDTH

export const terrainTiles = () =>
  new TileLayer<ImageBitmap>({
    id: 'tiles',
    // Draw 256px source tiles at 128 CSS pixels for finer terrain detail.
    tileSize: 128,
    maxZoom: 18,
    maxRequests: 20,
    getTileData: async ({ index: { x, y, z }, signal }) => {
      const res = await fetch(
        `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${z}/${y}/${x}`,
        { signal },
      )
      if (!res.ok) throw Error('Tile ' + res.status)
      return createImageBitmap(await res.blob())
    },
    // A missing tile leaves a gap in the terrain; the rest of the map still works.
    onTileError: () => {},
    renderSubLayers: ({ id, data, tile }) => {
      const [[west, south], [east, north]] = tile.boundingBox
      return new BitmapLayer({
        id,
        image: data,
        bounds: [west, south, east, north],
        desaturate: TILE_DESATURATION,
        tintColor: TILE_TINT,
      })
    },
  })

export function boundaryLayers(
  geo: FeatureCollection<Polygon | MultiPolygon>,
  lng: number,
) {
  const polygons = geo.features.flatMap((f) =>
    f.geometry.type === 'Polygon'
      ? [f.geometry.coordinates]
      : f.geometry.coordinates,
  )
  const rings = polygons.flat()
  const bounds = rings.flat().map(([lng, lat]) => ({ lng, lat }))
  const layers = [
    // Shade all but the park. Cutting the park out of the shade instead can
    // take half a minute where two parks share a border.
    new SolidPolygonLayer<Position[][]>({
      id: 'park',
      operation: 'mask',
      data: polygons,
      getPolygon: (d) => d as [number, number][][],
    }),
    new SolidPolygonLayer<[number, number][]>({
      id: 'outside',
      data: [
        [
          [lng - SHADE_REACH, -SHADE_REACH],
          [lng - SHADE_REACH, SHADE_REACH],
          [lng + SHADE_REACH, SHADE_REACH],
          [lng + SHADE_REACH, -SHADE_REACH],
        ],
      ],
      getPolygon: (d) => d,
      getFillColor: OUTSIDE_SHADE,
      extensions: [new MaskExtension()],
      ...{ maskId: 'park', maskInverted: true },
    }),
    new PathLayer<Position[]>({
      id: 'boundary',
      data: rings,
      getPath: (d) => d as [number, number][],
      getColor: BOUNDARY_COLOR,
      getWidth: BOUNDARY_WIDTH,
      widthUnits: 'pixels',
      jointRounded: true,
    }),
  ]
  return { bounds, layers }
}

export function trailLayers(
  geo: FeatureCollection<MultiLineString, { name: string }>,
) {
  const shared = {
    data: geo.features.flatMap((f) =>
      f.geometry.coordinates.map((path) => ({ ...f.properties, path })),
    ),
    getPath: (d: Trail) => d.path as [number, number][],
    widthUnits: 'pixels',
    jointRounded: true,
  } as const
  return [
    // A pale line underneath keeps the dashes clear of the terrain.
    new PathLayer<Trail>({
      ...shared,
      id: 'trail-casings',
      pickable: true,
      getWidth: TRAIL_CASING_WIDTH,
      getColor: TRAIL_CASING_COLOR,
    }),
    new PathLayer<Trail>({
      ...shared,
      id: 'trails',
      getWidth: TRAIL_WIDTH,
      getColor: TRAIL_COLOR,
      extensions: [new PathStyleExtension({ dash: true, dashMode: 'path' })],
      ...{ getDashArray: TRAIL_DASH, dashUnits: 'pixels' },
    }),
  ]
}

export type RoadProperties = Omit<Road, 'path'>

export function roadLayers(
  geo: FeatureCollection<MultiLineString, RoadProperties>,
) {
  const data = geo.features.flatMap((f) =>
    f.geometry.coordinates.map((path) => ({ ...f.properties, path })),
  )
  const shared = {
    data,
    getPath: roadPath,
    widthUnits: 'pixels',
    capRounded: true,
    jointRounded: true,
  } as const
  return [
    // Draw every casing first so junctions stay joined.
    new PathLayer<Road>({
      ...shared,
      id: 'casings',
      getWidth: (d) => roadWidth(d) + ROAD_CASING_EXTRA_WIDTH,
      getColor: (d) => (d.unpaved ? UNPAVED_CASING_COLOR : ROAD_CASING_COLOR),
    }),
    new PathLayer<Road>({
      ...shared,
      id: 'roads',
      pickable: true,
      getWidth: roadWidth,
      getColor: (d) => (d.unpaved ? UNPAVED_COLOR : ROAD_COLOR),
    }),
  ]
}

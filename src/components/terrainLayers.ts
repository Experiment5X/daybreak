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

type Road = {
  path: Position[]
  name: string | null
  minor: boolean
  unpaved: boolean
}
type Trail = { path: Position[]; name: string }
const roadPath = (road: Road) => road.path as [number, number][]
const roadWidth = (road: Road) => (road.minor ? 2 : 3.5)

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
        desaturate: 0.35,
        tintColor: [255, 251, 242],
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
          [lng - 80, -80],
          [lng - 80, 80],
          [lng + 80, 80],
          [lng + 80, -80],
        ],
      ],
      getPolygon: (d) => d,
      getFillColor: [33, 77, 69, 59],
      extensions: [new MaskExtension()],
      ...{ maskId: 'park', maskInverted: true },
    }),
    new PathLayer<Position[]>({
      id: 'boundary',
      data: rings,
      getPath: (d) => d as [number, number][],
      getColor: [24, 98, 80],
      getWidth: 1.6,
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
      getWidth: 3,
      getColor: [255, 255, 255, 170],
    }),
    new PathLayer<Trail>({
      ...shared,
      id: 'trails',
      getWidth: 1.6,
      getColor: [122, 40, 92],
      extensions: [new PathStyleExtension({ dash: true, dashMode: 'path' })],
      ...{ getDashArray: [6, 4], dashUnits: 'pixels' },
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
      getWidth: (d) => roadWidth(d) + 2.5,
      getColor: (d) => (d.unpaved ? [255, 255, 255] : [90, 61, 12]),
    }),
    new PathLayer<Road>({
      ...shared,
      id: 'roads',
      pickable: true,
      getWidth: roadWidth,
      getColor: (d) => (d.unpaved ? [143, 74, 31] : [255, 198, 41]),
    }),
  ]
}

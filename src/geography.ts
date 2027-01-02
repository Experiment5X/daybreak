import { readFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import type { Geometry } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'

const LAST_STATE_FIPS = 56
const ALASKA_FIPS = 2
const HAWAII_FIPS = 15
const HALF_TURN = 180
const FULL_TURN = 360
const ALBERS_CONE_CONSTANT = 0.602837
const ALBERS_CENTRAL_MERIDIAN = -96
const ALBERS_RADIAL_CONSTANT = 1.35122
const ALBERS_LATITUDE_FACTOR = 1.205674

const atlas: Topology<{ states: GeometryCollection }> = JSON.parse(
  readFileSync('node_modules/us-atlas/states-10m.json', 'utf8'),
)

export const states = feature(atlas, atlas.objects.states).features
export type Point = [number, number]

export function inContiguousUS(state: number) {
  return (
    state <= LAST_STATE_FIPS && state !== ALASKA_FIPS && state !== HAWAII_FIPS
  )
}

export function polygonRings(geometry: Geometry): number[][][] {
  if (geometry.type === 'Polygon') return geometry.coordinates
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat()
  return []
}

export function projection(
  mainland: boolean,
  centerLongitude: number,
  centerLatitude: number,
) {
  const radians = Math.PI / HALF_TURN

  // Albers equal-area conic projection for the contiguous United States.
  // The insets use a local equirectangular projection with longitude wrapping.
  return ([longitude, latitude]: number[]): Point => {
    if (!mainland) {
      const offset =
        ((longitude - centerLongitude + FULL_TURN + HALF_TURN) % FULL_TURN) -
        HALF_TURN
      return [offset * Math.cos(centerLatitude * radians), -latitude]
    }
    const angle =
      ALBERS_CONE_CONSTANT * (longitude - ALBERS_CENTRAL_MERIDIAN) * radians
    const radius = Math.sqrt(
      ALBERS_RADIAL_CONSTANT -
        ALBERS_LATITUDE_FACTOR * Math.sin(latitude * radians),
    )
    return [radius * Math.sin(angle), radius * Math.cos(angle)]
  }
}

export function fitProjection(
  points: Point[],
  width: number,
  height: number,
  horizontalPadding: number,
  verticalPadding: number,
) {
  if (!points.length) throw new Error('Missing region')

  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const left = Math.min(...xs)
  const top = Math.min(...ys)
  const mapWidth = Math.max(...xs) - left
  const mapHeight = Math.max(...ys) - top
  const scale = Math.min(
    (width - horizontalPadding) / mapWidth,
    (height - verticalPadding) / mapHeight,
  )

  return ([x, y]: Point): Point => [
    Math.round(width / 2 + (x - left - mapWidth / 2) * scale),
    Math.round(height / 2 + (y - top - mapHeight / 2) * scale),
  ]
}

// Keep points far enough apart to avoid drawing tiny segments in the SVG.
export function ringPath(
  ring: Point[],
  toPixel: (point: Point) => Point,
  minDistance: number,
) {
  const kept: Point[] = []
  for (const point of ring.map(toPixel)) {
    const last = kept.at(-1)
    if (
      !last ||
      Math.hypot(point[0] - last[0], point[1] - last[1]) >= minDistance
    ) {
      kept.push(point)
    }
  }
  return kept.length > 2 ? 'M' + kept.join(' ') + 'Z' : ''
}

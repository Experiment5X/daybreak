import { readFileSync, writeFileSync } from 'node:fs'
import type { FeatureCollection, Polygon, MultiPolygon } from 'geojson'

const ROAD_COORDINATE_PRECISION = 6
export type Point = [number, number]
export type Way = {
  id: number
  tags: Record<string, string>
  geometry: { lat: number; lon: number }[]
}

export const linePoints = (w: Way) =>
  w.geometry.map((p): Point => [p.lon, p.lat])

// Fewer decimals keep the map files small.
export const rounded = (lines: Point[][], digits: number) =>
  lines.map((line) =>
    line.map(([x, y]) => [+x.toFixed(digits), +y.toFixed(digits)]),
  )

// Split each line where it crosses the boundary and keep the inside pieces.
// Even-odd counting preserves holes and multiple polygons.
export function clip(line: Point[], rings: Point[][]) {
  const edges = rings.flatMap((ring) =>
    ring.slice(1).map((end, i) => [ring[i], end]),
  )

  function inside([x, y]: Point) {
    // Count the crossings of a horizontal ray extending to the right.
    const crossings = edges.filter(([start, end]) => {
      const [startX, startY] = start
      const [endX, endY] = end
      const crossesRay = startY > y !== endY > y
      return (
        crossesRay &&
        x < startX + ((endX - startX) * (y - startY)) / (endY - startY)
      )
    })
    return crossings.length % 2 === 1
  }

  const pieces: Point[][] = []
  let piece: Point[] = []
  for (const [i, end] of line.slice(1).entries()) {
    const start = line[i]
    const dx = end[0] - start[0]
    const dy = end[1] - start[1]
    const pointAt = (fraction: number): Point => [
      start[0] + dx * fraction,
      start[1] + dy * fraction,
    ]

    const cuts = segmentCuts(start, dx, dy, edges)

    piece = appendInsidePieces(cuts, pointAt, inside, piece, pieces)
  }
  if (piece.length) pieces.push(piece)
  return pieces
}

const main = /^(motorway|trunk|primary|secondary|tertiary|unclassified)$/
// Residential streets here are staff housing, except the Dog Canyon entrance.
// OSM's Butterfield Trail is the gated 4WD route to Williams Ranch.
// White Sands Missile Range roads that OSM maps without an access restriction.
// biome-ignore lint/style/noMagicNumbers: OpenStreetMap way identifiers.
const rangeRoads = [14540314, 802251901, 802251904, 802260087]
export function visitorRoad(t: Way['tags']) {
  if (
    [t.access, t.motor_vehicle].some((v) =>
      /^(no|private|permissive|forestry)$/.test(v ?? ''),
    )
  )
    return false
  return (
    main.test(t.highway) ||
    t.name === 'Dog Canyon Road' ||
    (t.highway === 'service' && !t.service && t.name !== 'Butterfield Trail')
  )
}

// Mapped as very rough or a poor track: high-clearance routes, not park drives.
export const rough = (t: Way['tags']) =>
  /^(very_bad|horrible|very_horrible|impassable)$/.test(t.smoothness ?? '') ||
  /^grade[345]$/.test(t.tracktype ?? '') ||
  t['4wd_only'] === 'yes'

// Roads without a surface tag stay in the default color.
export const unpaved = (t: Way['tags']) =>
  /^(unpaved|compacted|gravel|fine_gravel|pebblestone|rock|dirt|earth|ground|sand|mud|grass|cinder)$/.test(
    t.surface ?? '',
  )

export function parkRings(dir: string): Point[][] {
  const boundary: FeatureCollection<Polygon | MultiPolygon> = JSON.parse(
    readFileSync(dir + 'boundary.geojson', 'utf8'),
  )
  const rings = boundary.features.flatMap(({ geometry }) =>
    geometry.type === 'Polygon'
      ? geometry.coordinates
      : geometry.coordinates.flat(),
  )
  return rings.map((ring) =>
    ring.map(([longitude, latitude]) => [longitude, latitude]),
  )
}

// Every OpenStreetMap way matching the filter near the park.
export async function ways(rings: Point[][], filter: string) {
  const xs = rings.flat().map((p) => p[0]),
    ys = rings.flat().map((p) => p[1])
  const box = [
    Math.min(...ys),
    Math.min(...xs),
    Math.max(...ys),
    Math.max(...xs),
  ]
  const res = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'User-Agent': 'Daybreak/1.0 (local park guide)' },
    body: new URLSearchParams({
      data: `[out:json][timeout:90];way${filter}(${box});out tags geom;`,
    }),
  })
  if (!res.ok) throw Error('Overpass ' + res.status)
  const { elements, remark } = (await res.json()) as {
    elements: Way[]
    remark?: string
  }
  if (remark) throw Error(remark)
  return elements
}

if (import.meta.main) {
  const slug = process.argv[2]
  if (!/^[a-z0-9-]+$/.test(slug || ''))
    throw Error('Usage: bun run roads guadalupe-mountains')
  const dir = 'public/parks/' + slug + '/'
  const rings = parkRings(dir)
  const elements = await ways(rings, '[highway]')
  const visitor = elements.filter(
    (w) => visitorRoad(w.tags) && !rangeRoads.includes(w.id),
  )
  // One rough stretch rules out the whole named road, so no fragments remain.
  const skip = new Set(
    visitor.filter((w) => rough(w.tags)).map((w) => w.tags.name),
  )
  const roads = visitor.filter(
    (w) => !rough(w.tags) && !(w.tags.name && skip.has(w.tags.name)),
  )
  const uses = new Map<string, number>()
  const nodes = (w: Way) => new Set(w.geometry.map((p) => p.lat + ',' + p.lon))
  for (const w of roads)
    for (const n of nodes(w)) uses.set(n, (uses.get(n) ?? 0) + 1)
  const features = roads
    // Unnamed service roads that meet no other visitor road are ranch or utility spurs.
    .filter(
      (w) =>
        w.tags.highway !== 'service' ||
        w.tags.name ||
        [...nodes(w)].some((n) => uses.get(n)! > 1),
    )
    .flatMap((w) => {
      const coordinates = rounded(
        clip(linePoints(w), rings),
        ROAD_COORDINATE_PRECISION,
      )
      return coordinates.length
        ? [
            {
              type: 'Feature',
              properties: {
                name: w.tags.name ?? w.tags.ref ?? null,
                minor: w.tags.highway === 'service',
                unpaved: unpaved(w.tags),
              },
              geometry: { type: 'MultiLineString', coordinates },
            },
          ]
        : []
    })
  if (!features.length) throw Error('No roads found')
  writeFileSync(
    dir + 'roads.geojson',
    JSON.stringify({ type: 'FeatureCollection', features }) + '\n',
  )
  console.log(slug, features.length, 'road segments')
}

function segmentCuts(start: Point, dx: number, dy: number, edges: Point[][]) {
  // Find every boundary crossing along the line segment (fractions 0–1).
  const cuts = [0, 1]
  for (const [edgeStart, edgeEnd] of edges) {
    const edgeDx = edgeEnd[0] - edgeStart[0]
    const edgeDy = edgeEnd[1] - edgeStart[1]
    const cross = dx * edgeDy - dy * edgeDx
    if (!cross) continue

    const offsetX = edgeStart[0] - start[0]
    const offsetY = edgeStart[1] - start[1]
    const lineFraction = (offsetX * edgeDy - offsetY * edgeDx) / cross
    const edgeFraction = (offsetX * dy - offsetY * dx) / cross
    if (
      lineFraction > 0 &&
      lineFraction < 1 &&
      edgeFraction >= 0 &&
      edgeFraction <= 1
    ) {
      cuts.push(lineFraction)
    }
  }
  cuts.sort((a, b) => a - b)

  return cuts
}

function appendInsidePieces(
  cuts: number[],
  pointAt: (fraction: number) => Point,
  inside: (point: Point) => boolean,
  piece: Point[],
  pieces: Point[][],
) {
  // If a segment's midpoint is inside, that entire piece is inside.
  for (const [j, to] of cuts.slice(1).entries()) {
    const from = cuts[j]
    if (from === to) continue
    if (inside(pointAt((from + to) / 2))) {
      if (!piece.length) piece.push(pointAt(from))
      piece.push(pointAt(to))
    } else if (piece.length) {
      pieces.push(piece)
      piece = []
    }
  }
  return piece
}

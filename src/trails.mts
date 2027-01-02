import { writeFileSync } from 'node:fs'
import {
  clip,
  linePoints,
  parkRings,
  rounded,
  ways,
  type Point,
  type Way,
} from './roads.mts'

const TRAIL_COORDINATE_PRECISION = 5

// Climbers' ways to a rock face, shortcuts, and names that say nothing.
const unhelpful =
  /\bapproach\b|\bclimb(er|ing) access|\bdescent\b|\bshortcut|^x-country|^(trail )?to |^(trail|path|bypass|not a trail|the bitch trail)$/i

// The name to show, or nothing for a route to leave out.
export function label(name: string) {
  if (unhelpful.test(name)) return ''
  // The Park Service renamed this White Sands trail.
  if (name === 'Playa Trail') return 'Ice Age Trail'
  return /^\d[\d &]*$/.test(name) ? 'Trail ' + name : name
}

// Named routes people may walk. Tracks count only where cars may not drive.
export function trail(t: Way['tags']) {
  const closed = /^(no|private)$/
  return (
    !!label(t.name ?? '') &&
    !closed.test(t.foot ?? t.access ?? '') &&
    t.informal !== 'yes' &&
    !/^(sidewalk|crossing)$/.test(t.footway ?? '') &&
    walkableHighway(t)
  )
}

// Join pieces that meet end to end, so dashes run evenly along a trail.
export function join(lines: Point[][]) {
  const left = lines.map((l) => [...l])
  const done: Point[][] = []
  while (left.length) {
    let line = left.pop()!
    for (let i = 0; i < left.length; i++) {
      const next = left[i]
      const match = joinPair(line, next)
      if (!match) continue
      line = match
      left.splice(i, 1)
      i = -1
    }
    done.push(line)
  }
  return done
}

// Drop points that move the line by less than about 3 meters.
export function simplify(line: Point[], limit = 0.00003): Point[] {
  const start = line[0]
  const end = line.at(-1)!
  const dx = end[0] - start[0]
  const dy = end[1] - start[1]
  const lengthSquared = dx * dx + dy * dy
  let furthestIndex = 0
  let furthestDistance = limit

  // Find the point furthest from the straight line between the endpoints.
  for (const [index, point] of line.entries()) {
    const offsetX = point[0] - start[0]
    const offsetY = point[1] - start[1]
    const fraction = lengthSquared
      ? Math.max(0, Math.min(1, (offsetX * dx + offsetY * dy) / lengthSquared))
      : 0
    const distance = Math.hypot(
      offsetX - fraction * dx,
      offsetY - fraction * dy,
    )
    if (distance > furthestDistance) {
      furthestIndex = index
      furthestDistance = distance
    }
  }

  if (!furthestIndex) return [start, end]

  // Keep the furthest point and simplify both sides of it (Ramer–Douglas–Peucker).
  return [
    ...simplify(line.slice(0, furthestIndex + 1), limit).slice(0, -1),
    ...simplify(line.slice(furthestIndex), limit),
  ]
}

if (import.meta.main) {
  const slug = process.argv[2]
  if (!/^[a-z0-9-]+$/.test(slug || ''))
    throw Error('Usage: bun run trails guadalupe-mountains')
  const dir = 'public/parks/' + slug + '/'
  const rings = parkRings(dir)
  const found = await ways(
    rings,
    '[highway~"^(path|footway|steps|bridleway|track)$"][name]',
  )
  const named = Map.groupBy(
    found.filter((w) => trail(w.tags)),
    (w) => label(w.tags.name),
  )
  const features = [...named].flatMap(([name, parts]) => {
    const coordinates = rounded(
      join(parts.map(linePoints)).flatMap((l) => clip(simplify(l), rings)),
      TRAIL_COORDINATE_PRECISION,
    )
    return coordinates.length
      ? [
          {
            type: 'Feature',
            properties: { name },
            geometry: { type: 'MultiLineString', coordinates },
          },
        ]
      : []
  })
  if (!features.length) throw Error('No trails found')
  features.sort((a, b) => (a.properties.name < b.properties.name ? -1 : 1))
  writeFileSync(
    dir + 'trails.geojson',
    JSON.stringify({ type: 'FeatureCollection', features }) + '\n',
  )
  console.log(slug, features.length, 'named trails')
}

function walkableHighway(t: Way['tags']) {
  return (
    /^(path|footway|steps|bridleway)$/.test(t.highway) ||
    (t.highway === 'track' &&
      /^(no|private)$/.test(t.motor_vehicle ?? t.vehicle ?? t.access ?? ''))
  )
}

function joinPair(line: Point[], next: Point[]) {
  const [a, b] = [line[0], line.at(-1)!].map(String)
  const [c, d] = [next[0], next.at(-1)!].map(String)
  if (b === c) return [...line, ...next.slice(1)]
  if (b === d) return [...line, ...next.reverse().slice(1)]
  if (a === d) return [...next, ...line.slice(1)]
  if (a === c) return [...next.reverse(), ...line.slice(1)]
  return null
}

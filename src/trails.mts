import { writeFileSync } from 'node:fs'
import { clip, parkRings, ways, type Point, type Way } from './roads.mts'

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
    (/^(path|footway|steps|bridleway)$/.test(t.highway) ||
      (t.highway === 'track' &&
        closed.test(t.motor_vehicle ?? t.vehicle ?? t.access ?? '')))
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
      const [a, b] = [line[0], line.at(-1)!].map(String)
      const [c, d] = [next[0], next.at(-1)!].map(String)
      if (b === c) line = [...line, ...next.slice(1)]
      else if (b === d) line = [...line, ...next.reverse().slice(1)]
      else if (a === d) line = [...next, ...line.slice(1)]
      else if (a === c) line = [...next.reverse(), ...line.slice(1)]
      else continue
      left.splice(i, 1)
      i = -1
    }
    done.push(line)
  }
  return done
}

// Drop points that move the line by less than about 3 meters.
export function simplify(line: Point[], limit = 0.00003): Point[] {
  const [a, b] = [line[0], line.at(-1)!]
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
  const length = dx * dx + dy * dy
  let far = 0,
    most = limit
  for (const [i, p] of line.entries()) {
    const t = length
      ? Math.max(
          0,
          Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / length),
        )
      : 0
    const off = Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
    if (off > most) [far, most] = [i, off]
  }
  return far
    ? [
        ...simplify(line.slice(0, far + 1), limit).slice(0, -1),
        ...simplify(line.slice(far), limit),
      ]
    : [a, b]
}

if (import.meta.main) {
  const slug = process.argv[2]
  if (!/^[a-z0-9-]+$/.test(slug || ''))
    throw Error('Usage: npm run trails -- guadalupe-mountains')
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
    const coordinates = join(
      parts.map((w) => w.geometry.map((p): Point => [p.lon, p.lat])),
    )
      .flatMap((l) => clip(simplify(l), rings))
      .map((l) => l.map((p) => p.map((n) => +n.toFixed(5))))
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

import { readFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { passportRegion, passportRegions } from '../passport.ts'
import { catalog, heroPath, park } from './parks.ts'

const atlas: Topology<{ states: GeometryCollection }> = JSON.parse(
  readFileSync('node_modules/us-atlas/states-10m.json', 'utf8'),
)
const states = feature(atlas, atlas.objects.states).features

type Point = [number, number]
export type MapPark = {
  id: string
  slug: string
  name: string
  region: string
  passport: string
  hook: string
  image: string
  x: number
  y: number
  originX: number
  originY: number
}
export type MapRegion = {
  name: string
  width: number
  height: number
  land: { passport: string; paths: string[] }[]
  parks: MapPark[]
}

const regions = [
  {
    name: 'Contiguous United States',
    state: 0,
    width: 760,
    height: 460,
    lon: -96,
    lat: 38,
  },
  { name: 'Alaska', state: 2, width: 220, height: 145, lon: -150, lat: 64 },
  { name: 'Hawaiʻi', state: 15, width: 220, height: 96, lon: -157, lat: 20 },
  {
    name: 'American Samoa',
    state: 60,
    width: 220,
    height: 96,
    lon: -170,
    lat: -14,
    // Its outline has only 12 points, too few to draw large.
    margin: 130,
  },
  {
    name: 'U.S. Virgin Islands',
    state: 78,
    width: 220,
    height: 96,
    lon: -65,
    lat: 18,
  },
]

// Cuts each corner of a closed ring, a quarter of the way along its sides.
function soften(ring: number[][]) {
  const cut = ring.slice(1).flatMap(([x, y], i) => {
    const [fromX, fromY] = ring[i]
    return [
      [(3 * fromX + x) / 4, (3 * fromY + y) / 4],
      [(fromX + 3 * x) / 4, (fromY + 3 * y) / 4],
    ]
  })
  return [...cut, cut[0]]
}

export function parkMap(): MapRegion[] {
  const markers = catalog().flatMap((entry) => {
    const data = park(entry.slug)!
    const [state, lng, lat] = data.locator
    const base = {
      slug: entry.slug,
      name: entry.name,
      region: entry.region,
      hook: entry.hook,
      image: heroPath(entry.slug),
      passport: passportRegion(state),
      state,
    }
    if (entry.slug === 'sequoia-kings-canyon') {
      const grant = data.places.find((p) => p.name === 'General Grant Tree')!
      return [
        { ...base, id: 'sequoia', name: 'Sequoia', lng, lat },
        {
          ...base,
          id: 'kings-canyon',
          name: 'Kings Canyon',
          lng: grant.lng,
          lat: grant.lat,
        },
      ]
    }
    return [{ ...base, id: entry.slug, lng, lat }]
  })

  return regions.map(
    ({ name, state, width, height, lon, lat, margin = 32 }) => {
      const mainland = state === 0
      const includes = (id: number) =>
        mainland ? id <= 56 && id !== 2 && id !== 15 : id === state
      const rad = Math.PI / 180
      const project = ([x, y]: number[]): Point => {
        if (!mainland)
          return [(((x - lon + 540) % 360) - 180) * Math.cos(lat * rad), -y]
        const a = 0.602837 * (x + 96) * rad
        const r = Math.sqrt(1.35122 - 1.205674 * Math.sin(y * rad))
        return [r * Math.sin(a), r * Math.cos(a)]
      }
      const shown = states.filter((s) => includes(Number(s.id)))
      const shapes = shown.map(({ geometry }) => {
        const rings =
          geometry.type === 'Polygon'
            ? geometry.coordinates
            : geometry.type === 'MultiPolygon'
              ? geometry.coordinates.flat()
              : []
        // American Samoa's small eastern islands are 60 miles out, which would
        // leave its inset mostly ocean, so it shows the main island alone.
        return rings
          .filter((ring) => state !== 60 || ring[0][0] < -170)
          .map((ring) => (state === 60 ? soften(soften(ring)) : ring))
          .map((ring) => ring.map(project))
      })
      const points = shapes.flat(2)
      const left = Math.min(...points.map((p) => p[0]))
      const right = Math.max(...points.map((p) => p[0]))
      const top = Math.min(...points.map((p) => p[1]))
      const bottom = Math.max(...points.map((p) => p[1]))
      const scale = Math.min(
        (width - margin) / (right - left),
        (height - 32) / (bottom - top),
      )
      const xy = ([x, y]: Point): Point => [
        Math.round(width / 2 + (x - (left + right) / 2) * scale),
        Math.round(height / 2 + (y - (top + bottom) / 2) * scale),
      ]
      const paths = shapes.map((rings) =>
        rings
          .map((ring) => {
            const kept: Point[] = []
            for (const point of ring.map(xy)) {
              const last = kept.at(-1)
              if (
                !last ||
                Math.hypot(point[0] - last[0], point[1] - last[1]) >= 1
              )
                kept.push(point)
            }
            return kept.length > 2 ? 'M' + kept.join(' ') + 'Z' : ''
          })
          .join(''),
      )
      const parks: MapPark[] = []
      const spacing = 14
      for (const p of markers.filter((p) => includes(p.state))) {
        const [originX, originY] = xy(project([p.lng, p.lat]))
        let x = originX,
          y = originY
        // Spiral outward to the nearest free spot so a dot stays by its park.
        // A leader line connects any displaced dot to its geographic position.
        for (let attempt = 0; attempt < 400; attempt++) {
          if (
            parks.every(
              (other) => Math.hypot(other.x - x, other.y - y) >= spacing,
            )
          )
            break
          const angle = attempt * 2.399963
          const radius = Math.sqrt(attempt + 1)
          x = Math.max(
            9,
            Math.min(width - 9, originX + Math.cos(angle) * radius),
          )
          y = Math.max(
            9,
            Math.min(height - 9, originY + Math.sin(angle) * radius),
          )
        }
        parks.push({
          id: p.id,
          slug: p.slug,
          name: p.name,
          region: p.region,
          passport: p.passport,
          hook: p.hook,
          image: p.image,
          x,
          y,
          originX,
          originY,
        })
      }
      const land = passportRegions
        .map(({ id }) => ({
          passport: id,
          paths: paths.filter(
            (_, i) => passportRegion(Number(shown[i].id)) === id,
          ),
        }))
        .filter((group) => group.paths.length)
      return { name, width, height, land, parks }
    },
  )
}

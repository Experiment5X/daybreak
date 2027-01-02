import { iconPath } from './iconPath.ts'
import { readFileSync, writeFileSync, accessSync } from 'node:fs'
import { slugs, park } from './server/parks.ts'
import { locator } from './locator.mts'
import { z } from 'zod'

const MIN_CLOSED_RING_POINTS = 4
const ring = z
  .array(z.tuple([z.number(), z.number()]))
  .min(MIN_CLOSED_RING_POINTS)
const poly = z.array(ring).min(1)
const geometry = z.discriminatedUnion('type', [
  z.object({ type: z.literal('Polygon'), coordinates: poly }),
  z.object({
    type: z.literal('MultiPolygon'),
    coordinates: z.array(poly).min(1),
  }),
])
const lines = z.object({
  type: z.literal('MultiLineString'),
  coordinates: z.array(z.array(z.tuple([z.number(), z.number()])).min(2)),
})
for (const slug of slugs) {
  const p = park(slug)!
  const dir = 'public/parks/' + slug + '/'
  accessSync(dir + 'hero.webp')
  for (const place of p.places)
    accessSync('public' + iconPath(slug, place.icon))
  z.object({ features: z.array(z.object({ geometry })).min(1) }).parse(
    JSON.parse(readFileSync(dir + 'boundary.geojson', 'utf8')),
  )
  const roads = z
    .object({
      features: z.array(
        z.object({
          properties: z.object({ minor: z.boolean(), unpaved: z.boolean() }),
          geometry: lines,
        }),
      ),
    })
    .parse(JSON.parse(readFileSync(dir + 'roads.geojson', 'utf8')))
  const trails = z
    .object({
      features: z.array(
        z.object({
          properties: z.object({ name: z.string().min(1) }),
          geometry: lines,
        }),
      ),
    })
    .parse(JSON.parse(readFileSync(dir + 'trails.geojson', 'utf8')))
  if (!p.mapSource && (!roads.features.length || !trails.features.length))
    throw Error(slug + ': missing road or trail features')
  writeFileSync(dir + 'locator.svg', locator(...p.locator))
  console.log(slug, p.places.length, 'places,', p.trips.length, 'trips')
}

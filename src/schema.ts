import { z } from 'zod'
import { MINUTES_PER_DAY } from './plan.ts'

const MAX_LATITUDE = 90
const MAX_LONGITUDE = 180
const MONTHS_PER_YEAR = 12
const SATURDAY = 6
const MAX_TRIP_DAYS = 4
const text = z.string().trim().min(1)
const id = text.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const lat = z.number().min(-MAX_LATITUDE).max(MAX_LATITUDE),
  lng = z.number().min(-MAX_LONGITUDE).max(MAX_LONGITUDE)
const count = z.int().nonnegative()
const place = z.object({
  id,
  name: text,
  note: text,
  lat,
  lng,
  side: z.enum(['above', 'below', 'right', 'left']),
  icon: id,
})
const lot = z.object({
  center: text.optional(),
  name: text,
  lat,
  lng,
  capacity: count.nullable(),
  accessible: count.nullable(),
})
const activity = z.object({
  id,
  title: text,
  place: id,
  // Set when parts of the park are too far apart by road, or not linked, to
  // share a day. A day stays within one area.
  area: text.optional(),
  lot: text.nullable(),
  // Published drive from the main visitor area, for stops where straight-line
  // distance badly understates the road.
  drive: z
    .object({
      minutes: z.int().positive(),
      from: text,
      // Stops that share a road are reached one after the other.
      road: text.optional(),
      source: z.url(),
    })
    .optional(),
  minutes: z.int().positive(),
  difficulty: z.enum(['Casual', 'Medium', 'Tough']),
  meters: count.optional(),
  ascent: count.nullish(),
  terrain: text.optional(),
  safety: z.object({ note: text, source: z.url() }).optional(),
  // First and last month a seasonal road or trail is usually open.
  season: z
    .object({
      from: z.int().min(1).max(MONTHS_PER_YEAR),
      to: z.int().min(1).max(MONTHS_PER_YEAR),
      note: text,
    })
    .optional(),
  access: z
    .object({
      days: z.array(count.max(SATURDAY)),
      start: count.max(MINUTES_PER_DAY),
      end: count.max(MINUTES_PER_DAY),
      label: text,
      source: z.url(),
    })
    .optional(),
})
const trip = z.object({
  id,
  title: text,
  halfDay: z.boolean(),
  days: z.array(z.array(id).min(1)).min(1).max(MAX_TRIP_DAYS),
})
export const parkSchema = z
  .object({
    schemaVersion: z.literal(1),
    slug: id,
    code: text.regex(/^[a-z]{4}$/),
    name: text,
    officialName: text,
    region: text,
    // When it became a national park, not an earlier monument or reserve.
    established: text,
    timeZone: text.refine((t) =>
      Intl.supportedValuesOf('timeZone').includes(t),
    ),
    locator: z.tuple([count, lng, lat]),
    heroAlt: text,
    mapSource: z.literal('nps').optional(),
    locatorAlt: text,
    overview: text,
    stay: text,
    // NPS recreation visits in 2025.
    visits: count,
    reason: text,
    // Only surprises that affect nearly every visitor, not fees or single hikes.
    notices: z
      .array(z.object({ title: text, text, source: z.url() }))
      .min(1)
      .optional(),
    places: z.array(place).min(1),
    parking: z.array(lot),
    parkingChecked: z.iso.date(),
    parkingSource: z.url(),
    activities: z.array(activity).min(1),
    trips: z.array(trip).min(1),
  })
  .superRefine((p, ctx) => {
    function check(valid: boolean, path: string, message: string) {
      if (!valid)
        ctx.addIssue({ code: 'custom', message, path: path.split('.') })
    }
    for (const key of ['places', 'activities', 'trips', 'parking'] as const) {
      const ids = p[key].map((x) => ('id' in x ? x.id : x.name))
      check(new Set(ids).size === ids.length, key, 'Duplicate identifier')
    }
    const places = p.places.map((x) => x.id)
    const lots = p.parking.map((x) => x.name)
    const areas = new Map(p.activities.map((a) => [a.id, a.area]))
    for (const [i, a] of p.activities.entries()) {
      const path = 'activities.' + i
      check(places.includes(a.place), path, 'Unknown place')
      check(!a.lot || lots.includes(a.lot), path, 'Unknown parking lot')
    }
    for (const [i, t] of p.trips.entries()) {
      const path = 'trips.' + i
      check(!t.halfDay || t.days.length === 1, path, 'Invalid half day')
      for (const stop of t.days.flat())
        check(areas.has(stop), path, 'Unknown stop ' + stop)
      for (const day of t.days)
        check(
          new Set(day.map((stop) => areas.get(stop))).size === 1,
          path,
          'Day mixes unconnected areas',
        )
    }
  })
export type Park = z.infer<typeof parkSchema>
export type Activity = Park['activities'][number]
export type Trip = Park['trips'][number]

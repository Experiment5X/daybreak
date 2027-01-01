import { z } from 'zod'
const text = z.string().trim().min(1)
const id = text.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const lat = z.number().min(-90).max(90),
  lng = z.number().min(-180).max(180)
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
      from: z.int().min(1).max(12),
      to: z.int().min(1).max(12),
      note: text,
    })
    .optional(),
  access: z
    .object({
      days: z.array(count.max(6)),
      start: count.max(1440),
      end: count.max(1440),
      label: text,
      source: z.url(),
    })
    .optional(),
})
const trip = z.object({
  id,
  title: text,
  halfDay: z.boolean(),
  days: z.array(z.array(id).min(1)).min(1).max(4),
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
    p.activities.forEach((a, i) => {
      check(
        p.places.some((x) => x.id === a.place),
        'activities.' + i,
        'Unknown place',
      )
      check(
        !a.lot || p.parking.some((x) => x.name === a.lot),
        'activities.' + i,
        'Unknown parking lot',
      )
    })
    p.trips.forEach((t, i) => {
      check(!t.halfDay || t.days.length === 1, 'trips.' + i, 'Invalid half day')
      for (const stop of t.days.flat())
        check(
          p.activities.some((a) => a.id === stop),
          'trips.' + i,
          'Unknown stop ' + stop,
        )
      for (const day of t.days)
        check(
          new Set(
            day.map((stop) => p.activities.find((a) => a.id === stop)?.area),
          ).size === 1,
          'trips.' + i,
          'Day mixes unconnected areas',
        )
    })
  })
export type Park = z.infer<typeof parkSchema>
export type Activity = Park['activities'][number]
export type Trip = Park['trips'][number]

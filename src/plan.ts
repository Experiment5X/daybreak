import type { Park, Trip, Activity } from './schema'
import sun from 'suncalc'

export const DAY_START_MINUTES = 480
export const MAX_STOPS_PER_DAY = 20
export const MINUTES_PER_HOUR = 60
export const MINUTES_PER_DAY = 1440
export const LONG_DAY_MINUTES = 1200
const HOURS_PER_HALF_DAY = 12
const NOON_MINUTES = 720
const ARRIVAL_MINUTES = 15
const PARKING_MINUTES = 10
const LUNCH_START_MINUTES = 660
export const LUNCH_BREAK_MINUTES = 30
const ROUNDING_MINUTES = 5
const KM_PER_DEGREE = 111
const DEGREES_PER_HALF_TURN = 180
const MINUTES_PER_KM = 2
export const levels = ['Casual', 'Medium', 'Tough']
export function findActivity(p: Park, id: string) {
  return p.activities.find((a) => a.id === id)!
}
export function difficulty(p: Park, t: Trip) {
  return levels[
    Math.max(
      ...t.days
        .flat()
        .map((id) => levels.indexOf(findActivity(p, id).difficulty)),
    )
  ]
}
export function duration(t: Trip) {
  if (t.halfDay) return 'Half day'
  return t.days.length === 1 ? '1 day' : t.days.length + ' days'
}
export function clock(min: number) {
  return (
    (Math.floor(min / MINUTES_PER_HOUR) % HOURS_PER_HALF_DAY ||
      HOURS_PER_HALF_DAY) +
    ':' +
    String(min % MINUTES_PER_HOUR).padStart(2, '0') +
    (min % MINUTES_PER_DAY >= NOON_MINUTES ? ' PM' : ' AM')
  )
}
export function schedule(p: Park, day: string[]) {
  let time = DAY_START_MINUTES
  let rested = false
  const items = day.map((id) => findActivity(p, id))
  const point = (a: Activity) =>
    p.parking.find((l) => l.name === a.lot) ??
    p.places.find((x) => x.id === a.place)!
  // Remote stops on different roads are reached by way of the main visitor area.
  function travel(a: Activity, b: Activity) {
    if (a.lot && a.lot === b.lot) return 0
    if (a.drive?.road && a.drive.road === b.drive?.road)
      return PARKING_MINUTES + Math.abs(a.drive.minutes - b.drive.minutes)
    if (a.drive || b.drive) return remoteTravel(a, b)
    return localTravel(point(a), point(b))
  }
  const stops = items.map((activity, i) => {
    const arrival = activity.drive
      ? PARKING_MINUTES + activity.drive.minutes
      : ARRIVAL_MINUTES
    const transfer = i ? travel(items[i - 1], activity) : arrival
    const pause =
      i && time >= LUNCH_START_MINUTES && !rested ? LUNCH_BREAK_MINUTES : 0
    if (pause) rested = true
    const start = time + transfer + pause
    time = start + activity.minutes
    return { activity, start, transfer, pause }
  })
  let back = 0
  if (items[0]?.drive) back = items.at(-1)!.drive?.minutes ?? 0
  else if (items.length > 1) back = travel(items.at(-1)!, items[0])
  return { stops, back, end: time + back }
}
export function averageDayDuration(p: Park, t: Trip) {
  const total = t.days.reduce(
    (sum, day) => sum + schedule(p, day).end - DAY_START_MINUTES,
    0,
  )
  const average =
    Math.round(total / t.days.length / ROUNDING_MINUTES) * ROUNDING_MINUTES
  const hours = Math.floor(average / MINUTES_PER_HOUR)
  const minutes = average % MINUTES_PER_HOUR
  return [hours ? hours + 'h' : '', minutes ? minutes + 'm' : '']
    .filter(Boolean)
    .join(' ')
}
export function dayInfo(p: Park, date: string, offset: number) {
  const instant = new Date(date + 'T20:00:00Z')
  instant.setUTCDate(instant.getUTCDate() + offset)
  const [, lon, lat] = p.locator
  const times = sun.getTimes(instant, lat, lon)
  const fmt = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: p.timeZone,
  })
  function minutes(t: Date) {
    const [h, m] = fmt.format(t).split(':').map(Number)
    return h * MINUTES_PER_HOUR + m
  }
  // Near the Arctic Circle the sun can stay up, or down, all day.
  if (!Number.isFinite(+times.sunrise)) {
    const up = sun.getPosition(times.solarNoon, lat, lon).altitude > 0
    return {
      instant,
      sunrise: up ? -Infinity : Infinity,
      sunset: up ? Infinity : -Infinity,
    }
  }
  const sunrise = minutes(times.sunrise)
  const sunset = minutes(times.sunset)
  return {
    instant,
    sunrise,
    // In an Alaskan summer the sun sets after midnight, on the next day.
    sunset: sunset < sunrise ? sunset + MINUTES_PER_DAY : sunset,
  }
}
export function inSeason(a: Activity, instant: Date) {
  if (!a.season) return true
  const { from, to } = a.season
  const month = instant.getUTCMonth() + 1
  return from <= to
    ? month >= from && month <= to
    : month >= from || month <= to
}
export function restore(p: Park, value: string) {
  try {
    const ids = p.activities.map((a) => a.id)
    const data = JSON.parse(value)
    const trip = p.trips.find((t) => t.id === data.id)
    if (
      trip &&
      Array.isArray(data.days) &&
      data.days.length === trip.days.length &&
      data.days.every(
        (d: unknown) =>
          Array.isArray(d) &&
          d.length <= MAX_STOPS_PER_DAY &&
          d.every((id) => ids.includes(id)),
      ) &&
      typeof data.date === 'string' &&
      (!data.date ||
        (/^\d{4}-\d\d-\d\d$/.test(data.date) &&
          Number.isFinite(Date.parse(data.date))))
    ) {
      return { trip, days: data.days as string[][], date: data.date as string }
    }
  } catch {}
}
// NPS writes names with and without their accents, as in Haleakalā.
function plain(s: string) {
  return s
    .normalize('NFD')
    .toLowerCase()
    .replace(/[\p{M}ʻ‘’'`]/gu, '')
    .replace(/&/g, 'and')
}
// NPS files single overlooks under "Park Closure" too, so the title must say
// the park itself is closed.
function parkWide(p: Park, title: string) {
  const name = [p.officialName, p.name, 'park'].map(plain).join('|')
  return new RegExp(
    `^(the )?(entire |whole |all of )?(the )?(${name})( is| will| be| remains| temporarily| currently)*[ -]*(wide )?(closed?|closure|closing)\\b`,
  ).test(plain(title))
}
type Notice = { title: string; category: string }
export function shut<T extends Notice>(p: Park, alerts: T[]) {
  return alerts.find(
    (a) => a.category === 'Park Closure' && parkWide(p, a.title),
  )
}
export function closure<T extends Notice>(p: Park, id: string, alerts: T[]) {
  const activity = findActivity(p, id)
  const name = p.places.find((x) => x.id === activity.place)!.name
  const labels = [activity.title, name, activity.lot]
    .filter((label) => label !== null)
    .map(plain)
  return (
    shut(p, alerts) ??
    alerts.find((a) => {
      const title = plain(a.title)
      return labels.some(
        (label) =>
          title.startsWith(label) &&
          /^( trail)?( and parking lot)?( is)?( fully)? (closed|full closure)/.test(
            title.slice(label.length),
          ),
      )
    })
  )
}
export function closed(p: Park, id: string, alerts: Notice[]) {
  return !!closure(p, id, alerts)
}

function localTravel(
  previous: { lat: number; lng: number },
  next: { lat: number; lng: number },
) {
  const km = Math.hypot(
    (next.lat - previous.lat) * KM_PER_DEGREE,
    (next.lng - previous.lng) *
      KM_PER_DEGREE *
      Math.cos((next.lat * Math.PI) / DEGREES_PER_HALF_TURN),
  )
  return km === 0
    ? 0
    : Math.ceil((PARKING_MINUTES + km * MINUTES_PER_KM) / ROUNDING_MINUTES) *
        ROUNDING_MINUTES
}

function remoteTravel(a: Activity, b: Activity) {
  return PARKING_MINUTES + (a.drive?.minutes ?? 0) + (b.drive?.minutes ?? 0)
}

import type { Park, Trip, Activity } from './schema'
import sun from 'suncalc'
export const levels = ['Casual', 'Medium', 'Tough']
export function difficulty(p: Park, t: Trip) {
  return levels[
    Math.max(
      ...t.days
        .flat()
        .map((id) =>
          levels.indexOf(p.activities.find((a) => a.id === id)!.difficulty),
        ),
    )
  ]
}
export function duration(t: Trip) {
  return t.halfDay
    ? 'Half day'
    : t.days.length === 1
      ? '1 day'
      : t.days.length + ' days'
}
export function clock(min: number) {
  return (
    (Math.floor(min / 60) % 12 || 12) +
    ':' +
    String(min % 60).padStart(2, '0') +
    (min % 1440 >= 720 ? ' PM' : ' AM')
  )
}
export function schedule(p: Park, day: string[]) {
  let time = 480
  let rested = false
  const items = day.map((id) => p.activities.find((a) => a.id === id)!)
  const point = (a: Activity) =>
    p.parking.find((l) => l.name === a.lot) ??
    p.places.find((x) => x.id === a.place)!
  // Remote stops on different roads are reached by way of the main visitor area.
  function travel(a: Activity, b: Activity) {
    if (a.lot && a.lot === b.lot) return 0
    if (a.drive?.road && a.drive.road === b.drive?.road)
      return 10 + Math.abs(a.drive.minutes - b.drive.minutes)
    if (a.drive || b.drive)
      return 10 + (a.drive?.minutes ?? 0) + (b.drive?.minutes ?? 0)
    const previous = point(a),
      next = point(b)
    const km = Math.hypot(
      (next.lat - previous.lat) * 111,
      (next.lng - previous.lng) * 111 * Math.cos((next.lat * Math.PI) / 180),
    )
    return km === 0 ? 0 : Math.ceil((10 + km * 2) / 5) * 5
  }
  const stops = items.map((activity, i) => {
    const transfer = i
      ? travel(items[i - 1], activity)
      : activity.drive
        ? 10 + activity.drive.minutes
        : 15
    const pause = i && time >= 660 && !rested ? 30 : 0
    if (pause) rested = true
    const start = time + transfer + pause
    time = start + activity.minutes
    return { activity, start, transfer, pause }
  })
  const back = items[0]?.drive
    ? (items.at(-1)!.drive?.minutes ?? 0)
    : items.length > 1
      ? travel(items.at(-1)!, items[0])
      : 0
  return { stops, back, end: time + back }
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
    if (!Number.isFinite(+t)) return NaN
    const [h, m] = fmt.format(t).split(':').map(Number)
    return h * 60 + m
  }
  return {
    instant,
    sunrise: minutes(times.sunrise),
    sunset: minutes(times.sunset),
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
    const data = JSON.parse(value)
    const trip = p.trips.find((t) => t.id === data.id)
    if (
      trip &&
      Array.isArray(data.days) &&
      data.days.length === trip.days.length &&
      data.days.every(
        (d: unknown) =>
          Array.isArray(d) &&
          d.length <= 20 &&
          d.every((id) => p.activities.some((a) => a.id === id)),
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
// NPS files single overlooks under "Park Closure" too, so the title must say
// the park itself is closed.
function parkWide(p: Park, title: string) {
  const plain = (s: string) =>
    s
      .toLowerCase()
      .replace(/[ʻ‘’'`]/g, '')
      .replace(/&/g, 'and')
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
  const activity = p.activities.find((a) => a.id === id)!
  const name = p.places.find((x) => x.id === activity.place)!.name
  return (
    shut(p, alerts) ??
    alerts.find((a) =>
      [activity.title, name, activity.lot].some((label) => {
        const title = a.title.toLowerCase()
        return (
          label &&
          title.startsWith(label.toLowerCase()) &&
          /^( trail)?( (&|and) parking lot)?( is)?( fully)? (closed|full closure)/.test(
            title.slice(label.length),
          )
        )
      }),
    )
  )
}
export function closed(p: Park, id: string, alerts: Notice[]) {
  return !!closure(p, id, alerts)
}

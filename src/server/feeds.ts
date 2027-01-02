import { unstable_cache } from 'next/cache'
import { z } from 'zod'
import { cached } from './cache'
import { park } from './parks'

const UPSTREAM_TIMEOUT_MS = 8500
const MS_PER_SECOND = 1000
const ttl = 900000
async function json(url: string) {
  const res = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    headers: {
      'User-Agent':
        process.env.WEATHER_AGENT || 'Daybreak/1.0 (local park guide)',
    },
  })
  if (!res.ok) {
    // This gets logged, so leave out the query, which holds the API key.
    const { host, pathname } = new URL(url)
    throw Error(`Upstream ${res.status} from ${host}${pathname}`)
  }
  return res.json()
}
const alert = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  url: z.string(),
  lastIndexedDate: z.string().optional(),
})
export const conditions = cached(
  async (slug) => {
    const { code } = park(slug)!
    const key = encodeURIComponent(process.env.NPS_API_KEY || 'DEMO_KEY')
    const response = await json(
      'https://developer.nps.gov/api/v1/alerts?parkCode=' +
        code +
        '&api_key=' +
        key,
    )
    return z.array(alert).parse(response.data)
  },
  ttl,
  (f) => unstable_cache(f, ['conditions'], { revalidate: ttl / MS_PER_SECOND }),
)
const period = z.object({
  isDaytime: z.boolean(),
  name: z.string(),
  startTime: z.iso.datetime({ offset: true }),
  endTime: z.iso.datetime({ offset: true }),
  temperature: z.number(),
  temperatureUnit: z.string(),
  shortForecast: z.string(),
})
export const weather = cached(
  async (slug) => {
    const [, lon, lat] = park(slug)!.locator
    const point = await json(
      'https://api.weather.gov/points/' + lat + ',' + lon,
    )
    // The National Weather Service has no daily forecast for American Samoa.
    if (point.properties.forecast === null) return []
    const url = new URL(point.properties.forecast)
    if (url.origin !== 'https://api.weather.gov') throw Error('Forecast host')
    const res = await json(url.href)
    const periods = z
      .array(period)
      .parse(res.properties.periods)
      .filter((p) => Date.parse(p.endTime) > Date.now())
    if (!periods.length) throw Error('Expired forecast')
    return periods
  },
  ttl,
  (f) => unstable_cache(f, ['weather'], { revalidate: ttl / MS_PER_SECOND }),
)
export type Alerts = Awaited<ReturnType<typeof conditions>>
export type Forecast = Awaited<ReturnType<typeof weather>>

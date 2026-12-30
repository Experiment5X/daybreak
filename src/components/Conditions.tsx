import { useState } from 'react'
import Icon from './Icon'
import Weather from './Weather'
import Sky from './Sky'
import type { Park } from '../schema'
import type { Alerts, Forecast } from '../server/feeds'
function stamp(park: Park, value?: Alerts | Forecast | null) {
  if (value === undefined) return 'Checking…'
  if (!value?.checkedAt) return 'Unavailable'
  return (
    (value.status === 'stale' ? 'Outdated · ' : 'Checked ') +
    new Date(value.checkedAt).toLocaleString('en-US', {
      timeZone: park.timeZone,
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    })
  )
}
export default function Conditions({
  park,
  alerts,
}: {
  park: Park
  alerts?: Alerts | null
}) {
  const base = 'https://www.nps.gov/' + park.code + '/planyourvisit/'
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="conditions">
      <div className="condition-bar">
        <button
          aria-expanded={expanded}
          aria-controls="alerts"
          onClick={() => setExpanded(!expanded)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v8m0 2v2" />
          </svg>
          {alerts?.data ? alerts.data.length + ' park alerts' : 'Park alerts'}
          {!alerts?.data && ' · ' + stamp(park, alerts)}
          <Icon name="chevron" />
        </button>
      </div>
      <div id="alerts" hidden={!expanded}>
        {stamp(park, alerts)}
        {alerts?.data?.map((a) => (
          <div key={a.title}>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            {a.url.startsWith('https://') && <a href={a.url}>Details ↗</a>}
          </div>
        ))}
        <a href={base + 'conditions.htm'}>NPS conditions ↗</a> ·{' '}
        <a href={base + 'fees.htm'}>Fees and passes ↗</a> ·{' '}
        <a href={base + 'hours.htm'}>Hours ↗</a>
      </div>
    </div>
  )
}
export function ParkWeather({
  park,
  weather,
}: {
  park: Park
  weather?: Forecast | null
}) {
  const [expanded, setExpanded] = useState(false)
  const now = weather?.data?.[0]
  const href =
    'https://forecast.weather.gov/MapClick.php?lat=' +
    park.locator[2] +
    '&lon=' +
    park.locator[1]
  return (
    <section className="park-weather" aria-labelledby="weather-heading">
      <div className="condition-bar">
        <h2 id="weather-heading">Weather</h2>
        <button
          aria-expanded={expanded}
          aria-controls="weather"
          onClick={() => setExpanded(!expanded)}
        >
          {now ? (
            <>
              <Sky text={now.shortForecast} night={!now.isDaytime} />
              <span>
                {now.name} · {now.temperature}°{now.temperatureUnit}{' '}
                <span className="sky-text">{now.shortForecast}</span>
                {weather?.status === 'stale' && ' · Outdated'}
              </span>
            </>
          ) : (
            'Forecast · ' + stamp(park, weather)
          )}
          <Icon name="chevron" />
        </button>
      </div>{' '}
      <div id="weather" hidden={!expanded}>
        <Weather
          weather={weather}
          zone={park.timeZone}
          href={href}
          stamp={stamp(park, weather)}
        />
      </div>
    </section>
  )
}

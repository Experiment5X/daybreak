import type { Park } from '../schema'
import type { Alerts, Forecast } from '../server/feeds'
export default function Conditions({
  park,
  alerts,
  weather,
}: {
  park: Park
  alerts?: Alerts | null
  weather?: Forecast | null
}) {
  const base = 'https://www.nps.gov/' + park.code + '/planyourvisit/'
  function stamp(value?: Alerts | Forecast | null) {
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
  const now = weather?.data?.[0]
  return (
    <div className="conditions">
      <details>
        <summary>
          {alerts?.data ? alerts.data.length + ' park alerts' : 'Park alerts'} ·{' '}
          {stamp(alerts)}
        </summary>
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
      </details>
      <details>
        <summary>
          {now
            ? now.name +
              ' · ' +
              now.temperature +
              '°' +
              now.temperatureUnit +
              ' ' +
              now.shortForecast
            : 'Weather'}{' '}
          · {stamp(weather)}
        </summary>
        {weather?.data?.slice(1, 7).map((t) => (
          <p key={t.startTime}>
            {t.name} · {t.temperature}°{t.temperatureUnit} · {t.shortForecast}
          </p>
        ))}
        <a
          href={
            'https://forecast.weather.gov/MapClick.php?lat=' +
            park.locator[2] +
            '&lon=' +
            park.locator[1]
          }
        >
          NWS forecast and warnings ↗
        </a>
      </details>
    </div>
  )
}

import type { Forecast } from '../server/feeds'
import Sky from './Sky'

export default function Weather({
  weather,
  zone,
  href,
  stamp,
}: {
  weather?: Forecast | null
  zone: string
  href: string
  stamp: string
}) {
  const periods = weather?.data ?? []
  const days = periods.filter((t) => t.isDaytime).slice(0, 5)
  return (
    <>
      <div className="outlook">
        {days.map((day) => {
          const night = periods.find(
            (t) => !t.isDaytime && t.startTime === day.endTime,
          )
          const date = new Date(day.startTime)
          return (
            <div key={day.startTime} className="forecast-day">
              <b>
                {date.toLocaleDateString('en-US', {
                  weekday: 'short',
                  timeZone: zone,
                })}{' '}
                <span>
                  {date.toLocaleDateString('en-US', {
                    day: 'numeric',
                    timeZone: zone,
                  })}
                </span>
              </b>
              <Sky text={day.shortForecast} />
              <div className="degrees">
                <b aria-label={'High ' + day.temperature + ' degrees'}>
                  {day.temperature}°
                </b>
                {night && (
                  <span
                    title={night.shortForecast}
                    aria-label={'Low ' + night.temperature + ' degrees'}
                  >
                    {night.temperature}°
                  </span>
                )}
              </div>
              <span>{day.shortForecast}</span>
            </div>
          )
        })}
      </div>
      <div className="weather-source">
        <span>{stamp}</span>
        <a href={href}>NWS forecast and warnings ↗</a>
      </div>
    </>
  )
}

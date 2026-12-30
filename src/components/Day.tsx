import type { Park } from '../schema'
import { clock, schedule, dayInfo, closed } from '../plan'
import type { Alerts, Forecast } from '../server/feeds'
export type Inputs = {
  park: Park
  focus: (id: string) => void
  alerts: NonNullable<Alerts['data']>
  weather: NonNullable<Forecast['data']>
}
export default function Day({
  park: p,
  day,
  date,
  index,
  change,
  focus,
  alerts,
  weather,
}: Inputs & {
  day: string[]
  date: string
  index: number
  change: (next: string[]) => void
}) {
  const { stops, end } = schedule(p, day)
  const info = date ? dayInfo(p, date, index) : null
  const forecast =
    info &&
    weather.find(
      (t) =>
        Date.parse(t.startTime) <= +info.instant &&
        Date.parse(t.endTime) > +info.instant,
    )
  function move(i: number, d: number) {
    const next = day.slice()
    next.splice(i + d, 0, ...next.splice(i, 1))
    change(next)
  }
  return (
    <div className="day">
      <h3>
        Day {index + 1}{' '}
        {info &&
          ' · ' +
            info.instant.toLocaleDateString('en-US', {
              timeZone: p.timeZone,
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })}
      </h3>
      {info && (
        <p>
          {Number.isFinite(info.sunset) &&
            'Sunset around ' + clock(info.sunset) + ' · '}
          {forecast
            ? forecast.shortForecast
            : 'Forecast unavailable for this date'}
        </p>
      )}
      {info && (end > info.sunset || 480 < info.sunrise) && (
        <p className="warn">Part of this plan falls outside daylight hours.</p>
      )}
      {end > 1200 && <p className="warn">Long day. Consider removing stops.</p>}
      {stops.map(({ activity: a, start, transfer, pause }, i) => (
        <div className="stop" key={i + a.id}>
          <p>
            {pause ? '30 min break · ' : ''}
            {transfer} min for{' '}
            {i ? 'travel and parking' : 'arrival and parking'}
          </p>
          <div className="bar">
            <b>
              {clock(start)} · {a.title}
            </b>
            <div className="tools">
              <button onClick={() => focus(a.place)}>Map</button>
              <button
                aria-label={'Move ' + a.title + ' up'}
                disabled={!i}
                onClick={() => move(i, -1)}
              >
                ↑
              </button>
              <button
                aria-label={'Move ' + a.title + ' down'}
                disabled={i === day.length - 1}
                onClick={() => move(i, 1)}
              >
                ↓
              </button>
              <button
                aria-label={'Remove ' + a.title}
                onClick={() => change(day.filter((_, j) => i !== j))}
              >
                Remove
              </button>
            </div>
          </div>
          {closed(p, a.id, alerts) && (
            <b className="warn">
              Closure reported. Review park alerts before visiting.
            </b>
          )}
          <p>
            {a.difficulty} · {a.minutes} min
            {a.meters ? ' · ' + (a.meters / 1609).toFixed(1) + ' mi' : ''}
            {a.ascent
              ? ' · ' + Math.round(a.ascent * 3.281) + ' ft gain'
              : ''}{' '}
            {a.terrain && '· ' + a.terrain}
          </p>
          {a.lot && (
            <p>
              Parking · {a.lot} ·{' '}
              {p.parking.find((l) => l.name === a.lot)?.capacity ?? 'Unknown'}{' '}
              total spaces
            </p>
          )}
        </div>
      ))}
      <div className="bar">
        <b>{day.length ? 'Finish around ' + clock(end) : 'Choose a stop'}</b>
        <select
          aria-label={'Add stop on day ' + (index + 1)}
          value=""
          disabled={day.length >= 20}
          onChange={(e) => change([...day, e.target.value])}
        >
          <option value="" disabled>
            Add a stop
          </option>
          {p.activities
            .filter((a) => !day.includes(a.id) && !closed(p, a.id, alerts))
            .map((a) => (
              <option value={a.id} key={a.id}>
                {a.title}
              </option>
            ))}
        </select>
      </div>
    </div>
  )
}

import Icon from './Icon'
import Stop from './Stop'
import type { Park } from '../schema'
import {
  clock,
  schedule,
  dayInfo,
  closed,
  DAY_START_MINUTES,
  LONG_DAY_MINUTES,
  MAX_STOPS_PER_DAY,
} from '../plan'
import type { Alerts, Forecast } from '../server/feeds'
export type Inputs = {
  park: Park
  focus: (id: string, lot: string | null) => void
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
  const { stops, back, end } = schedule(p, day)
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
      <DayHeading
        index={index}
        park={p}
        info={info}
        forecast={forecast}
        end={end}
      />
      {stops.map((stop, i) => (
        <Stop
          key={i + stop.activity.id}
          park={p}
          alerts={alerts}
          focus={focus}
          stop={stop}
          i={i}
          last={i === day.length - 1}
          move={move}
          info={info}
          remove={() => change(day.filter((_, j) => i !== j))}
        />
      ))}

      <div className="bar">
        <b>
          {day.length ? 'Finish around ' + clock(end) : 'Choose a stop'}
          {back > 0 && <span>{back} min return included</span>}
        </b>
        <select
          aria-label={'Add stop on day ' + (index + 1)}
          value=""
          disabled={day.length >= MAX_STOPS_PER_DAY}
          onChange={(e) => change([...day, e.target.value])}
        >
          <option value="" disabled>
            Add a stop
          </option>
          {p.activities
            .filter(
              (a) =>
                !day.includes(a.id) &&
                !closed(p, a.id, alerts) &&
                (!stops.length || a.area === stops[0].activity.area),
            )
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

function DayHeading({
  index,
  park: p,
  info,
  forecast,
  end,
}: {
  index: number
  park: Park
  info: ReturnType<typeof dayInfo> | null
  forecast: Inputs['weather'][number] | null | undefined
  end: number
}) {
  return (
    <>
      <div className="bar day-title">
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
          <span>
            <Icon name="sunset" /> Sunset{' '}
            {Number.isFinite(info.sunset) ? clock(info.sunset) : 'unavailable'}
            {forecast && ' · ' + forecast.shortForecast}
          </span>
        )}
      </div>
      {info && (end > info.sunset || DAY_START_MINUTES < info.sunrise) && (
        <p className="warn">Part of this plan falls outside daylight hours.</p>
      )}
      {end > LONG_DAY_MINUTES && (
        <p className="warn">Long day. Consider removing stops.</p>
      )}
    </>
  )
}

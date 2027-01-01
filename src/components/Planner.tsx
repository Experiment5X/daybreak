import { usePlan } from './usePlan'
import {
  levels,
  difficulty,
  duration,
  closure,
  shut,
  inSeason,
  dayInfo,
} from '../plan'
import Day, { type Inputs } from './Day'
export default function Planner(
  props: Inputs & { route: (ids: string[]) => void },
) {
  const { park: p, alerts, route } = props
  const {
    trip,
    pick,
    days,
    edit,
    date,
    setDate,
    stay,
    setStay,
    level,
    setLevel,
    message,
    say,
    select,
    save,
  } = usePlan(p, route)
  const chosen = p.trips.filter(
    (t) =>
      duration(t) === stay &&
      levels.indexOf(difficulty(p, t)) <= levels.indexOf(level),
  )
  const matching = chosen.filter(
    (t) =>
      !date ||
      t.days.every((day, i) => {
        const { instant } = dayInfo(p, date, i)
        return day.every((id) =>
          inSeason(
            p.activities.find((a) => a.id === id)!,
            instant,
          ),
        )
      }),
  )
  const offSeason = chosen.length - matching.length
  const available = matching.filter(
    (t) => !t.days.flat().some((id) => closure(p, id, alerts)),
  )
  const hidden = matching.length - available.length
  const parkClosed = shut(p, alerts)
  const causes = parkClosed
    ? [parkClosed]
    : alerts.filter((a) =>
        matching.some((t) =>
          t.days.flat().some((id) => closure(p, id, alerts) === a),
        ),
      )
  return (
    <section id="stay">
      <h2>Trip ideas</h2>
      <div className="filters">
        <label>
          Length of stay
          <select
            aria-label="Length of stay"
            value={stay}
            onChange={(e) => {
              setStay(e.target.value)
              pick(undefined)
              edit([])
              say('')
            }}
          >
            {[...new Set(p.trips.map(duration))].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="bar">
            Max difficulty <b>{level}</b>
          </span>
          <div className="difficulty" data-level={level}>
            <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden>
              <path d="M0 40 28 28 45 24 62 29 102 40Z" />
              <path d="M80 40 120 24 131 25 150 13 167 23 178 22 210 40Z" />
              <path d="M185 40 217 20 227 21 255 1 272 18 279 18 300 40Z" />
            </svg>
            <input
              type="range"
              aria-label="Max difficulty"
              aria-valuetext={level}
              max={levels.length - 1}
              value={levels.indexOf(level)}
              onChange={(e) => {
                setLevel(levels[+e.target.value])
                pick(undefined)
                edit([])
                say('')
              }}
            />
          </div>
        </label>
        <label>
          Start date{' '}
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value)
              say('')
            }}
          />
        </label>
      </div>
      <div className="options">
        {available.map((t) => (
          <button
            key={t.id}
            aria-pressed={trip?.id === t.id}
            onClick={() => select(t)}
          >
            <b>{t.title}</b>
            {difficulty(p, t)} · {t.days.flat().length}{' '}
            {t.days.flat().length === 1 ? 'stop' : 'stops'}
            <span>
              {t.days
                .flat()
                .map((id) => p.activities.find((a) => a.id === id)!.title)
                .join(' · ')}
            </span>
          </button>
        ))}
      </div>
      {causes.length > 0 && (
        <p className="warn">
          {parkClosed
            ? 'The park is reported closed, so trip ideas are hidden.'
            : hidden +
              (hidden === 1 ? ' trip is' : ' trips are') +
              ' hidden because of a reported closure.'}
          {causes.map((a) => (
            <span key={a.title}>
              {' '}
              <a
                href={
                  a.url.startsWith('https://')
                    ? a.url
                    : 'https://www.nps.gov/' +
                      p.code +
                      '/planyourvisit/conditions.htm'
                }
              >
                {a.title} ↗
              </a>
            </span>
          ))}
        </p>
      )}
      {offSeason > 0 && !parkClosed && (
        <p>
          {offSeason +
            (offSeason === 1 ? ' more trip needs' : ' more trips need') +
            ' roads or trails usually closed on these dates.'}
        </p>
      )}
      {!chosen.length && !parkClosed && (
        <p>No matching trips. Try another stay or a higher difficulty.</p>
      )}
      <span role="status">{message}</span>
      {trip && (
        <div className="planner">
          <div className="bar">
            <h3>Your plan</h3>
            <div className="tools">
              <button onClick={() => select(trip)}>Reset</button>
              <button onClick={() => save(false)}>Save</button>
              <button className="primary" onClick={() => save(true)}>
                Copy link
              </button>
            </div>
          </div>
          <p>
            Times are local estimates. Select a stop for parking and trail
            details.
          </p>
          {days.map((day, i) => (
            <Day
              {...props}
              key={i}
              index={i}
              day={day}
              date={date}
              change={(next) => {
                edit(days.map((d, j) => (i === j ? next : d)))
                say('')
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}

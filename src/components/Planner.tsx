import { usePlan } from './usePlan'
import {
  levels,
  difficulty,
  duration,
  averageDayDuration,
  closure,
  findActivity,
  shut,
} from '../plan'
import type { Trip } from '../schema'
import Day, { type Inputs } from './Day'
import DifficultyRidge from './DifficultyRidge'

// Trips that fit the filters, those still open, and the alerts that close others.
function matchTrips(
  p: Inputs['park'],
  stay: string,
  level: string,
  alerts: Inputs['alerts'],
) {
  const chosen = p.trips.filter(
    (t) =>
      duration(t) === stay &&
      levels.indexOf(difficulty(p, t)) <= levels.indexOf(level),
  )
  const stops = chosen.flatMap((t) => t.days.flat())
  const closures = new Map(stops.map((id) => [id, closure(p, id, alerts)]))
  const reported = new Set(closures.values())
  return {
    chosen,
    available: chosen.filter(
      (t) => !t.days.flat().some((id) => closures.get(id)),
    ),
    causes: alerts.filter((a) => reported.has(a)),
  }
}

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
  const parkClosed = shut(p, alerts)
  const { chosen, available, causes } = matchTrips(p, stay, level, alerts)
  function clear() {
    pick(undefined)
    edit([])
    say('')
  }
  return (
    <section id="stay">
      <h2>Trip ideas</h2>
      <TripFilters
        park={p}
        stay={stay}
        level={level}
        changeStay={(next) => {
          setStay(next)
          clear()
        }}
        changeLevel={(next) => {
          setLevel(next)
          clear()
        }}
      />
      <div className="options">
        {available.map((t) => (
          <TripOption
            key={t.id}
            park={p}
            trip={t}
            selected={trip?.id === t.id}
            select={() => select(t)}
          />
        ))}
      </div>
      <ClosureNotice
        park={p}
        parkClosed={!!parkClosed}
        hidden={chosen.length - available.length}
        causes={parkClosed ? [parkClosed] : causes}
      />
      {!chosen.length && !parkClosed && (
        <p>No matching trips. Try another stay or a higher difficulty.</p>
      )}
      <span role="status">{message}</span>
      {trip && (
        <div className="planner">
          <div className="bar">
            <h3>Your plan</h3>
            <PlanTools
              date={date}
              changeDate={(next) => {
                setDate(next)
                say('')
              }}
              reset={() => select(trip)}
              save={save}
            />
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

function PlanTools({
  date,
  changeDate,
  reset,
  save,
}: {
  date: string
  changeDate: (next: string) => void
  reset: () => void
  save: (share: boolean) => void
}) {
  return (
    <div className="tools">
      <label>
        Start date
        <input
          type="date"
          value={date}
          onChange={(e) => changeDate(e.target.value)}
        />
      </label>
      <button type="button" onClick={reset}>
        Reset
      </button>
      <button type="button" onClick={() => save(false)}>
        Save
      </button>
      <button type="button" className="primary" onClick={() => save(true)}>
        Copy link
      </button>
    </div>
  )
}

function TripOption({
  park: p,
  trip: t,
  selected,
  select,
}: {
  park: Inputs['park']
  trip: Trip
  selected: boolean
  select: () => void
}) {
  const stops = t.days.flat()
  return (
    <button type="button" aria-pressed={selected} onClick={select}>
      <b>{t.title}</b>
      <span>
        About {averageDayDuration(p, t)}
        {t.days.length > 1 ? '/day' : ''}
      </span>
      {difficulty(p, t)} · {stops.length}{' '}
      {stops.length === 1 ? 'stop' : 'stops'}
      <span>{stops.map((id) => findActivity(p, id).title).join(' · ')}</span>
    </button>
  )
}

function ClosureNotice({
  park: p,
  parkClosed,
  hidden,
  causes,
}: {
  park: Inputs['park']
  parkClosed: boolean
  hidden: number
  causes: Inputs['alerts']
}) {
  if (!causes.length) return null
  return (
    <p className="warn">
      {parkClosed
        ? 'The park is reported closed, so trip ideas are hidden.'
        : hidden +
          (hidden === 1 ? ' trip is' : ' trips are') +
          ' hidden because of a reported closure.'}
      {causes.map((a, i) => (
        <span key={i}>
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
  )
}

function TripFilters({
  park: p,
  stay,
  level,
  changeStay,
  changeLevel,
}: {
  park: Inputs['park']
  stay: string
  level: string
  changeStay: (next: string) => void
  changeLevel: (next: string) => void
}) {
  return (
    <div className="filters">
      <label>
        Length of stay
        <select
          aria-label="Length of stay"
          value={stay}
          onChange={(e) => {
            changeStay(e.target.value)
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
          <DifficultyRidge />
          <input
            type="range"
            aria-label="Max difficulty"
            aria-valuetext={level}
            max={levels.length - 1}
            value={levels.indexOf(level)}
            onChange={(e) => {
              changeLevel(levels[+e.target.value])
            }}
          />
        </div>
      </label>
    </div>
  )
}

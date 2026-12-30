import { usePlan } from './usePlan'
import { levels, difficulty, duration, closed } from '../plan'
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
  const available = p.trips.filter(
    (t) =>
      duration(t) === stay &&
      (!level || difficulty(p, t) === level) &&
      !t.days.flat().some((id) => closed(p, id, alerts)),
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
          Hiking difficulty
          <select
            aria-label="Hiking difficulty"
            value={level}
            onChange={(e) => {
              setLevel(e.target.value)
              pick(undefined)
              edit([])
              say('')
            }}
          >
            <option value="">All levels</option>
            {levels.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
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
      {!available.length && (
        <p>No matching trips. Try another stay or select all levels.</p>
      )}
      <span role="status">{message}</span>
      {trip && (
        <div className="planner">
          <div className="bar">
            <h3>{trip.title}</h3>
            <div className="tools">
              <button onClick={() => select(trip)}>Reset</button>
              <button onClick={() => save(false)}>Save</button>
              <button className="primary" onClick={() => save(true)}>
                Copy link
              </button>
            </div>
          </div>
          <p>
            Estimated local times. Travel and parking buffers are approximate.
            Check gate hours, trail access and the drive back before leaving.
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

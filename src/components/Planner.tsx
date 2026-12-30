import { useState, useEffect } from 'react'
import { levels, difficulty, duration, restore, closed } from '../plan'
import type { Trip } from '../schema'
import Day, { type Inputs } from './Day'
export default function Planner(
  props: Inputs & { route: (ids: string[]) => void },
) {
  const { park: p, alerts, route } = props
  const key = 'parkside-' + p.slug
  const [trip, pick] = useState<Trip>()
  const [days, edit] = useState<string[][]>([])
  const [date, setDate] = useState('')
  const [stay, setStay] = useState('1 day')
  const [level, setLevel] = useState('')
  const [message, say] = useState('')
  function select(t: Trip) {
    pick(t)
    edit(t.days)
    say('')
  }
  useEffect(() => {
    try {
      const value =
        new URLSearchParams(location.search).get('plan') ||
        localStorage.getItem(key)
      if (!value) return
      const saved = restore(p, value)
      if (!saved) {
        say('This plan is no longer available. Please choose another.')
        return
      }
      pick(saved.trip)
      edit(saved.days)
      setDate(saved.date)
      setStay(duration(saved.trip))
    } catch {
      say('Local storage unavailable.')
    }
  }, [key, p])
  useEffect(() => {
    route(days.flat().map((id) => p.activities.find((a) => a.id === id)!.place))
  }, [days, p, route])
  const available = p.trips.filter(
    (t) =>
      duration(t) === stay &&
      (!level || difficulty(p, t) === level) &&
      !t.days.flat().some((id) => closed(p, id, alerts)),
  )
  async function save(share: boolean) {
    const value = JSON.stringify({ id: trip?.id, days, date })
    try {
      if (!share) {
        localStorage.setItem(key, value)
        say('Saved on this device.')
        return
      }
      const url = new URL(location.href)
      url.searchParams.set('plan', value)
      url.hash = 'stay'
      history.replaceState(null, '', url)
      await navigator.clipboard.writeText(url.href)
      say('Link copied.')
    } catch {
      say(
        share
          ? 'Copy the plan link from your address bar.'
          : 'Unable to save on this device.',
      )
    }
  }
  return (
    <section id="stay">
      <h2>Trip ideas</h2>
      <div className="tools">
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
            <br />
            {t.days
              .flat()
              .map((id) => p.activities.find((a) => a.id === id)!.title)
              .join(' · ')}
          </button>
        ))}
      </div>
      {!available.length && (
        <p>No matching trips. Try another stay or select all levels.</p>
      )}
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
      <p role="status">{message}</p>
    </section>
  )
}

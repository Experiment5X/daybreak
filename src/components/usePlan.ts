import { useState, useEffect } from 'react'
import type { Park, Trip } from '../schema'
import { difficulty, duration, restore } from '../plan'
export function usePlan(p: Park, route: (ids: string[]) => void) {
  // The app's old name, kept so plans people already saved still load.
  const key = 'parkside-' + p.slug
  const [trip, pick] = useState<Trip>()
  const [days, edit] = useState<string[][]>([])
  const [date, setDate] = useState('')
  const [stay, setStay] = useState(
    p.trips.some((t) => duration(t) === '1 day')
      ? '1 day'
      : duration(p.trips[0]),
  )
  const [level, setLevel] = useState('Medium')
  const [message, say] = useState('')
  function select(t: Trip) {
    pick(t)
    edit(t.days)
    say('')
  }
  useEffect(() => {
    const today = new Intl.DateTimeFormat('sv-SE', {
      timeZone: p.timeZone,
    }).format(new Date())
    setDate(today)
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
      setDate(saved.date || today)
      setStay(duration(saved.trip))
      if (difficulty(p, saved.trip) === 'Tough') setLevel('Tough')
    } catch {
      say('Local storage unavailable.')
    }
  }, [key, p])
  useEffect(() => {
    route(days.flat().map((id) => p.activities.find((a) => a.id === id)!.place))
  }, [days, p, route])
  async function save(share: boolean) {
    const value = JSON.stringify({ id: trip?.id, days, date })
    try {
      if (!share) {
        localStorage.setItem(key, value)
        const clean = new URL(location.href)
        clean.searchParams.delete('plan')
        history.replaceState(null, '', clean)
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
  return {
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
  }
}

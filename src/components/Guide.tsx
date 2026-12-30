'use client'
import { useState, useEffect } from 'react'
import type { Park } from '../schema'
import type { Alerts, Forecast } from '../server/feeds'
import Explorer from './Explorer'
import Planner from './Planner'
import Conditions, { TripWeather } from './Conditions'

function useFeed<T>(path: string) {
  const [result, set] = useState<T | null>()
  useEffect(() => {
    let active = true
    async function check() {
      try {
        const res = await fetch(path)
        const value = await res.json()
        if (active) set(value)
      } catch {
        if (active) set(null)
      }
    }
    check()
    const timer = setInterval(check, 900000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [path])
  return result
}
export default function Guide({ park: p }: { park: Park }) {
  const base = '/api/parks/' + p.slug
  const alerts = useFeed<Alerts>(base + '/conditions')
  const weather = useFeed<Forecast>(base + '/weather')
  const [focus, setFocus] = useState<{ id: string }>()
  const [route, setRoute] = useState<string[]>([])
  return (
    <>
      <Conditions park={p} alerts={alerts} />
      <Planner
        heading={<TripWeather park={p} weather={weather} />}
        park={p}
        alerts={alerts?.data ?? []}
        weather={weather?.status === 'fresh' ? (weather.data ?? []) : []}
        focus={(id) => {
          setFocus({ id })
          document.querySelector('#map')?.scrollIntoView()
        }}
        route={setRoute}
      />
      <Explorer park={p} focus={focus} route={route} />
    </>
  )
}

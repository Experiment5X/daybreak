'use client'
import { useState, useEffect } from 'react'
import type { Park } from '../schema'
import type { Result } from '../server/cache'
import type { Alerts, Forecast } from '../server/feeds'
import Explorer from './Explorer'
import Planner from './Planner'
import Conditions from './Conditions'

const FEED_REFRESH_MS = 900000

function useFeed<T>(path: string) {
  const [result, set] = useState<Result<T> | null>()
  useEffect(() => {
    let active = true
    async function check() {
      let next: Result<T> | null = null
      try {
        const res = await fetch(path)
        next = await res.json()
      } catch {}
      if (active)
        set((last) =>
          last?.data && !next?.data ? { ...last, status: 'stale' } : next,
        )
    }
    check()
    const timer = setInterval(check, FEED_REFRESH_MS)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [path])
  return result
}
export default function Guide({ park: p }: { park: Park }) {
  const base = '/api/parks/' + p.slug
  const alerts = useFeed<NonNullable<Alerts['data']>>(base + '/conditions')
  const weather = useFeed<NonNullable<Forecast['data']>>(base + '/weather')
  const [focus, setFocus] = useState<{ id: string; lot: string | null }>()
  const [route, setRoute] = useState<string[]>([])
  return (
    <>
      <Conditions park={p} alerts={alerts} />
      <Explorer park={p} focus={focus} route={route} />
      <Planner
        park={p}
        alerts={alerts?.data ?? []}
        weather={weather?.status === 'fresh' ? (weather.data ?? []) : []}
        focus={(id, lot) => setFocus({ id, lot })}
        route={setRoute}
      />
    </>
  )
}

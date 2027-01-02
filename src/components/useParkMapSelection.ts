import { useEffect, useRef, useState } from 'react'
import type { MapPark } from '../server/parkMap'

export function useParkMapSelection() {
  const [selected, select] = useState<MapPark>()
  const card = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!selected) return
    card.current?.focus({ preventScroll: true })
    dot(selected)?.scrollIntoView({ block: 'nearest' })
    card.current?.scrollIntoView({ block: 'nearest' })
    // A press outside the card closes it. Dragging the map, scrolling and the
    // map's own buttons leave it open.
    let start: PointerEvent | undefined
    const controller = new AbortController()
    const { signal } = controller
    document.addEventListener('pointerdown', (e) => (start = e), { signal })
    document.addEventListener(
      'pointerup',
      (e) => {
        if (
          start &&
          Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) <
            6 &&
          !(start.target as Element).closest(
            '.park-map-card, .park-map-canvas button',
          )
        )
          select(undefined)
      },
      { signal },
    )
    return () => controller.abort()
  }, [selected])

  function close() {
    if (selected) dot(selected)?.focus({ preventScroll: true })
    select(undefined)
  }

  return { selected, select, card, close }
}

const dot = (p: MapPark) => document.getElementById('park-dot-' + p.id)

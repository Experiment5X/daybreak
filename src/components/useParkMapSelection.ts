import { useEffect, useRef, useState } from 'react'
import type { MapPark } from '../server/parkMap'

const CLICK_MOVEMENT_THRESHOLD = 6

export function useParkMapSelection() {
  const [selected, select] = useState<MapPark>()
  const card = useRef<HTMLElement>(null)
  const marker = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!selected) return
    card.current?.focus({ preventScroll: true })
    marker.current?.scrollIntoView({ block: 'nearest' })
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
            CLICK_MOVEMENT_THRESHOLD &&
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
    marker.current?.focus({ preventScroll: true })
    select(undefined)
  }

  return { selected, select, card, marker, close }
}

import { useEffect, useState, type RefObject } from 'react'
import type { Park } from '../schema'
import type { Controller } from './terrain'

export function useTerrain(
  frame: RefObject<HTMLDivElement | null>,
  park: Park,
  onPick: (id: string) => void,
) {
  const [controller, setController] = useState<Controller>()
  const [error, setError] = useState(false)

  useEffect(() => {
    const node = frame.current
    if (!node) return

    let disposed = false
    let instance: Controller | undefined

    function reportError() {
      if (!disposed) setError(true)
    }

    const loadMap = async () => {
      try {
        const { init } = await import('./terrain')
        if (disposed) return
        instance = init(node, park, onPick, reportError)
        setController(instance)
      } catch {
        reportError()
      }
    }

    // Load deck.gl shortly before the visitor scrolls to the map.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        void loadMap()
      },
      { rootMargin: '350px' },
    )
    observer.observe(node)

    return () => {
      disposed = true
      observer.disconnect()
      instance?.destroy()
    }
  }, [frame, park, onPick])

  return { controller, error }
}

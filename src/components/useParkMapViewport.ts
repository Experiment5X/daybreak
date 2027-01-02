import { useEffect, useRef, useState } from 'react'
import { pointer, select } from 'd3-selection'
import { zoom, zoomIdentity, zoomTransform, type ZoomBehavior } from 'd3-zoom'
import type { MapPark, MapRegion } from '../server/parkMap'

const MAX_ZOOM = 10
const MIN_TOUCH_GAP = 24
const TARGET_TOUCH_GAP = 28
const initialView = { x: 0, y: 0, scale: 1 }

type SafariGesture = MouseEvent & { scale: number }

export function useParkMapViewport(
  region: MapRegion,
  choose: (park: MapPark) => void,
) {
  const frame = useRef<HTMLDivElement>(null)
  const behavior = useRef<ZoomBehavior<HTMLDivElement, unknown>>(null)
  const [view, setView] = useState(initialView)
  const [pan, setPan] = useState(false)
  const { width, height } = region

  useEffect(() => {
    const node = frame.current!
    const selection = select(node)
    const bounds = (): [[number, number], [number, number]] => [
      [0, 0],
      [node.clientWidth, node.clientHeight],
    ]
    const interaction = zoom<HTMLDivElement, unknown>()
    const defaultWheelDelta = interaction.wheelDelta() as unknown as (
      event: WheelEvent,
    ) => number
    interaction
      .wheelDelta((event) => {
        // Use D3's pinch sensitivity for the Command key as well as Control.
        const wheel =
          event.metaKey && !event.ctrlKey
            ? new WheelEvent('wheel', {
                deltaY: event.deltaY,
                deltaMode: event.deltaMode,
                ctrlKey: true,
              })
            : event
        return defaultWheelDelta(wheel)
      })
      .scaleExtent([1, MAX_ZOOM])
      .extent(bounds)
      .translateExtent(bounds())
      .filter((event) => {
        if (event.type === 'wheel') return event.ctrlKey || event.metaKey
        if (event.type === 'dblclick' || event.target.closest('button'))
          return false
        if (event.type === 'touchstart' && node.dataset.pan !== 'true')
          return false
        return !event.button && zoomTransform(node).k > 1
      })
      .on('zoom', ({ transform }) => {
        if (!node.clientWidth || !node.clientHeight) return
        const [x, y] = transform.invert([0, 0])
        setView({
          x: (x * width) / node.clientWidth,
          y: (y * height) / node.clientHeight,
          scale: transform.k,
        })
        if (transform.k === 1) setPan(false)
      })

    behavior.current = interaction
    selection.call(interaction)

    // D3 handles wheel and touch gestures. Safari also emits native gestures.
    let gestureStartScale = 1
    selection
      .on(
        'wheel.browser',
        (event) => {
          if (event.ctrlKey || event.metaKey) event.preventDefault()
        },
        { passive: false },
      )
      .on(
        'gesturestart.browser',
        (event) => {
          event.preventDefault()
          gestureStartScale = zoomTransform(node).k
        },
        { passive: false },
      )
      .on(
        'gesturechange.browser',
        (event) => {
          const gesture = event as unknown as SafariGesture
          gesture.preventDefault()
          selection.call(
            interaction.scaleTo,
            gestureStartScale * gesture.scale,
            pointer(gesture, node),
          )
        },
        { passive: false },
      )
      .on('gestureend.browser', (event) => event.preventDefault(), {
        passive: false,
      })

    // Preserve the visible map area when the responsive viewport changes size.
    let previousBounds = bounds()[1]
    const observer = new ResizeObserver(() => {
      const size = bounds()[1]
      if (!size[0] || !size[1]) return
      const transform = zoomTransform(node)
      interaction.translateExtent(bounds())
      if (!previousBounds[0] || !previousBounds[1]) previousBounds = size
      selection.call(
        interaction.transform,
        zoomIdentity
          .translate(
            (transform.x * size[0]) / previousBounds[0],
            (transform.y * size[1]) / previousBounds[1],
          )
          .scale(transform.k),
      )
      previousBounds = size
    })
    observer.observe(node)

    return () => {
      observer.disconnect()
      selection.on('.zoom', null).on('.browser', null)
      behavior.current = null
    }
  }, [width, height])

  function reset() {
    const node = frame.current!
    select(node).call(behavior.current!.transform, zoomIdentity)
  }

  function selectPark(park: MapPark, touch: boolean) {
    const node = frame.current!
    const scale = zoomTransform(node).k
    const pixelsPerUnit = node.clientWidth / width
    const gap =
      pixelsPerUnit *
      Math.min(
        ...region.parks
          .filter((other) => other.id !== park.id)
          .map((other) =>
            Math.hypot(
              other.originX - park.originX,
              other.originY - park.originY,
            ),
          ),
      )

    // Spread crowded touch targets before opening a preview.
    if (touch && scale < MAX_ZOOM && gap * scale < MIN_TOUCH_GAP) {
      const selection = select(node)
      const interaction = behavior.current!
      selection.call(interaction.scaleTo, TARGET_TOUCH_GAP / gap)
      selection.call(
        interaction.translateTo,
        park.originX * pixelsPerUnit,
        (park.originY * node.clientHeight) / height,
      )
    } else {
      choose(park)
    }
  }

  return { frame, view, pan, setPan, selectPark, reset }
}

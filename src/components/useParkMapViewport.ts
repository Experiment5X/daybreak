import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import type { MapPark, MapRegion } from '../server/parkMap'

type MapView = { x: number; y: number; scale: number }
const initialView: MapView = { x: 0, y: 0, scale: 1 }

export function useParkMapViewport(
  region: MapRegion,
  choose: (park: MapPark) => void,
) {
  const frame = useRef<HTMLDivElement>(null)
  const [view, setView] = useState(initialView)
  const [pan, setPan] = useState(false)
  const current = useRef(initialView)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  const { width, height } = region

  function updateView(next: MapView) {
    const { scale } = next
    if (scale === 1) setPan(false)
    const bounded = {
      scale,
      x: Math.max(0, Math.min(width - width / scale, next.x)),
      y: Math.max(0, Math.min(height - height / scale, next.y)),
    }
    current.current = bounded
    setView(bounded)
  }

  function zoomTo(scale: number, clientX?: number, clientY?: number) {
    const box = frame.current!.getBoundingClientRect()
    const u = clientX == null ? 0.5 : (clientX - box.left) / box.width
    const v = clientY == null ? 0.5 : (clientY - box.top) / box.height
    const old = current.current
    scale = Math.max(1, Math.min(10, scale))
    updateView({
      scale,
      x: old.x + u * width * (1 / old.scale - 1 / scale),
      y: old.y + v * height * (1 / old.scale - 1 / scale),
    })
  }

  useEffect(() => {
    const node = frame.current!
    const controller = new AbortController()
    const options = { passive: false, signal: controller.signal }
    node.addEventListener(
      'wheel',
      (e) => {
        // Chrome and Firefox expose trackpad pinches as modified wheel events.
        if (!e.ctrlKey && !e.metaKey) return
        e.preventDefault()
        const change = e.deltaY * (e.deltaMode ? 16 : 1) * 0.02
        zoomTo(
          current.current.scale * 2 ** -Math.max(-0.5, Math.min(0.5, change)),
          e.clientX,
          e.clientY,
        )
      },
      options,
    )
    // Safari on macOS exposes native gesture events.
    let gestureScale = 1
    type Gesture = MouseEvent & { scale: number }
    node.addEventListener(
      'gesturestart',
      (e) => {
        e.preventDefault()
        gestureScale = current.current.scale
      },
      options,
    )
    node.addEventListener(
      'gesturechange',
      (e) => {
        e.preventDefault()
        const gesture = e as Gesture
        zoomTo(gestureScale * gesture.scale, gesture.clientX, gesture.clientY)
      },
      options,
    )
    node.addEventListener('gestureend', (e) => e.preventDefault(), options)
    return () => controller.abort()
    // Map dimensions are fixed for each region.
  }, [width, height])

  function startPan(e: ReactPointerEvent<HTMLDivElement>) {
    if (
      e.button !== 0 ||
      (e.pointerType === 'touch' && !pan) ||
      current.current.scale <= 1 ||
      (e.target as Element).closest('button')
    )
      return
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function movePan(e: ReactPointerEvent<HTMLDivElement>) {
    const previous = drag.current
    if (!previous || previous.id !== e.pointerId) return
    const box = e.currentTarget.getBoundingClientRect()
    const old = current.current
    updateView({
      ...old,
      x: old.x - ((e.clientX - previous.x) * width) / box.width / old.scale,
      y: old.y - ((e.clientY - previous.y) * height) / box.height / old.scale,
    })
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
  }

  function endPan() {
    drag.current = null
  }

  function centerOn(p: MapPark, scale: number) {
    updateView({
      scale,
      x: p.originX - width / scale / 2,
      y: p.originY - height / scale / 2,
    })
  }

  // A fingertip covers several crowded dots, so the first tap spreads them out.
  function selectPark(p: MapPark, touch: boolean) {
    const { scale } = current.current
    const unit = frame.current!.clientWidth / width
    const others = region.parks.filter((other) => other.id !== p.id)
    const gap =
      unit *
      Math.min(
        ...others.map((o) =>
          Math.hypot(o.originX - p.originX, o.originY - p.originY),
        ),
      )
    if (touch && scale < 10 && gap * scale < 24)
      centerOn(p, Math.min(10, 28 / gap))
    else choose(p)
  }

  return {
    frame,
    view,
    pan,
    setPan,
    startPan,
    movePan,
    endPan,
    selectPark,
    reset: () => updateView(initialView),
  }
}

const WHEEL_LINE_PIXELS = 16
const PINCH_SENSITIVITY = 0.02
const WHEEL_SENSITIVITY = 0.004
const MAX_WHEEL_ZOOM_STEP = 0.5

function bindSafariPinch(
  frame: HTMLElement,
  listen: AddEventListenerOptions,
  getZoom: () => number,
  zoomTo: (level: number, e: MouseEvent) => void,
) {
  // Safari on Mac reports a pinch with its own events instead.
  let pinchZoom = 0
  type Pinch = MouseEvent & { scale: number }
  if (!navigator.maxTouchPoints) {
    frame.addEventListener(
      'gesturestart',
      (e) => {
        e.preventDefault()
        pinchZoom = getZoom()
      },
      listen,
    )
    frame.addEventListener(
      'gesturechange',
      (e) => {
        e.preventDefault()
        zoomTo(pinchZoom + Math.log2((e as Pinch).scale), e as Pinch)
      },
      listen,
    )
  }
}

export function bindMapGestures(
  node: HTMLDivElement,
  getZoom: () => number,
  zoomTo: (level: number, e: MouseEvent) => void,
) {
  // The frame also holds the map's buttons and caption.
  const frame = node.parentElement!
  const listeners = new AbortController()
  const listen = { signal: listeners.signal, passive: false }
  frame.addEventListener(
    'wheel',
    (e) => {
      // Browsers report a trackpad pinch as a wheel event with Ctrl held.
      const pinch = e.ctrlKey || e.metaKey
      // Plain scrolling moves the page unless the map fills the screen.
      if (!pinch && !frame.matches('.expanded')) return
      e.preventDefault()
      const change =
        e.deltaY *
        (e.deltaMode ? WHEEL_LINE_PIXELS : 1) *
        (pinch ? PINCH_SENSITIVITY : WHEEL_SENSITIVITY)
      zoomTo(
        getZoom() -
          Math.max(-MAX_WHEEL_ZOOM_STEP, Math.min(MAX_WHEEL_ZOOM_STEP, change)),
        e,
      )
    },
    listen,
  )
  bindSafariPinch(frame, listen, getZoom, zoomTo)
  return listeners
}

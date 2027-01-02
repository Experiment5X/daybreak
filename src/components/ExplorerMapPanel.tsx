import { useEffect, useState, type KeyboardEvent, type RefObject } from 'react'
import Icon from './Icon'
import type { Landmark } from './ExplorerLandmarks'

function trapDialogFocus(e: KeyboardEvent<HTMLDialogElement>) {
  if (e.key !== 'Tab') return
  const controls = Array.from(
    // biome-ignore lint/plugin: The map adds its own buttons here outside React.
    e.currentTarget.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    ),
  ).filter(
    (element) =>
      element.getClientRects().length &&
      getComputedStyle(element).visibility === 'visible',
  )
  const first = controls[0]
  const last = controls.at(-1)
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last?.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first?.focus()
  }
}

export default function MapPanel({
  dialog,
  frame,
  fullscreen,
  error,
  active,
  lot,
  reset,
}: {
  dialog: RefObject<HTMLDialogElement | null>
  frame: RefObject<HTMLDivElement | null>
  fullscreen: RefObject<HTMLButtonElement | null>
  error: boolean
  active: Landmark | undefined
  lot: string | null
  reset: () => void
}) {
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    if (!expanded) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [expanded])
  function toggleFullscreen() {
    const node = dialog.current!
    if (expanded) {
      node.close()
      node.setAttribute('open', '')
      setExpanded(false)
      fullscreen.current?.focus({ preventScroll: true })
    } else {
      node.removeAttribute('open')
      node.showModal()
      setExpanded(true)
      fullscreen.current?.focus({ preventScroll: true })
    }
  }
  return (
    <div className="map-panel">
      <dialog
        ref={dialog}
        open
        aria-modal={expanded || undefined}
        role={expanded ? 'dialog' : 'region'}
        aria-label="Park map"
        className={'frame' + (expanded ? ' expanded' : '')}
        onKeyDown={(e) => {
          if (expanded) trapDialogFocus(e)
        }}
        onCancel={(e) => {
          e.preventDefault()
          toggleFullscreen()
        }}
      >
        <div
          ref={frame}
          id="terrain"
          role="region"
          aria-label="Interactive park map"
        />
        {error && <p>Map unavailable</p>}
        <button type="button" id="reset" onClick={reset}>
          Reset
        </button>
        <button
          type="button"
          ref={fullscreen}
          className="expand"
          title={expanded ? 'Close full screen' : 'Full screen'}
          aria-label={expanded ? 'Close full screen' : 'Full screen'}
          onClick={toggleFullscreen}
        >
          <Icon name={expanded ? 'close' : 'expand'} />
        </button>
        {active && (
          <div className="caption" role="status">
            {active.name} · {active.note}
            {lot && ' · Park at ' + lot}
          </div>
        )}
      </dialog>
    </div>
  )
}

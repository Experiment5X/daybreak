import { iconPath } from '../iconPath'
import Icon from './Icon'
import { useState, useEffect, useRef, useCallback } from 'react'
import type { Park } from '../schema'
import { useTerrain } from './useTerrain'
export default function Explorer({
  park,
  focus,
  route,
}: {
  park: Park
  focus?: { id: string; lot: string | null }
  route: string[]
}) {
  const [parking, setParking] = useState(false)
  const [active, setActive] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [list, setList] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const fullscreen = useRef<HTMLButtonElement>(null)
  const scrollToMap = useRef(false)
  const frame = useRef<HTMLDivElement>(null)
  const shown = useRef<typeof focus>(undefined)
  const lot = focus?.id === active ? focus.lot : null
  const rows = parking
    ? park.parking.map((lot, i) => ({
        ...lot,
        id: 'lot' + i,
        icon: '',
        note:
          (lot.capacity === null
            ? 'Capacity unknown'
            : lot.capacity + ' total spaces') +
          (lot.accessible ? ' · ' + lot.accessible + ' accessible' : ''),
      }))
    : park.places
  const activeRow = rows.find((row) => row.id === active)
  const selectMapPin = useCallback((id: string) => {
    setParking(/^lot\d+$/.test(id))
    setActive(id)

    // On phones the map and list are alternate views.
    const canScrollList =
      !dialog.current?.matches(':modal') &&
      matchMedia('(min-width: 851px)').matches
    if (canScrollList) {
      document.getElementById('row-' + id)?.scrollIntoView({ block: 'nearest' })
    }
  }, [])
  const { controller, error } = useTerrain(frame, park, selectMapPin)
  useEffect(() => {
    if (focus) {
      setParking(false)
      setActive(focus.id)
      setList(false)
    }
  }, [focus])
  // Wait for the map view to be visible before scrolling to a trip stop.
  useEffect(() => {
    if (
      !focus ||
      focus === shown.current ||
      parking ||
      list ||
      active !== focus.id
    )
      return
    shown.current = focus
    frame.current?.scrollIntoView({ block: 'center' })
  }, [focus, parking, active, list])
  useEffect(() => {
    controller?.render(active, route, lot)
    if (scrollToMap.current && !list) {
      scrollToMap.current = false
      fullscreen.current?.focus({ preventScroll: true })
      frame.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [controller, parking, active, route, focus, lot, list])
  useEffect(() => {
    if (!expanded) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [expanded])

  function openMap() {
    if (list) {
      setList(false)
      scrollToMap.current = true
    } else {
      frame.current?.scrollIntoView({ block: 'nearest' })
    }
  }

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
    <section id="map">
      <div className="bar">
        <h2>
          {parking ? 'Parking' : 'Landmarks'} ({rows.length})
        </h2>
        <div className="tools">
          {park.parking
            .filter((l) => l.center)
            .map((lot) => (
              <button
                key={lot.name}
                onClick={() => {
                  setParking(true)
                  setActive('lot' + park.parking.indexOf(lot))
                  openMap()
                }}
              >
                <img src="/visitor-center.svg" alt="" />
                {lot.center}
              </button>
            ))}
          <button
            onClick={() => {
              setParking(!parking)
              setActive('')
            }}
          >
            {parking ? 'Show landmarks' : 'Parking lots'}
          </button>
        </div>
      </div>
      <div className="map-view-switch" role="group" aria-label="Landmark view">
        <button aria-pressed={!list} onClick={() => setList(false)}>
          Map
        </button>
        <button aria-pressed={list} onClick={() => setList(true)}>
          List
        </button>
      </div>
      <div className="legend">
        <span>
          <img src="/visitor-center.svg" alt="" /> Visitor center access
        </span>
        <span>
          <b>P</b> Parking
        </span>
        <span>
          <i /> Park roads
        </span>
        <span>
          <i className="unpaved" /> Unpaved roads
        </span>
        <span>
          <i className="trail" /> Trails
        </span>
      </div>
      {parking && (
        <p>
          Lot capacity only. Live availability unknown.{' '}
          <a href={park.parkingSource}>NPS parking ↗</a> · Reviewed{' '}
          {park.parkingChecked}
        </p>
      )}
      <div className="explore" data-view={list ? 'list' : 'map'}>
        <div id="landmarks">
          {rows.map((x) => (
            <button
              id={'row-' + x.id}
              key={x.id}
              aria-pressed={active === x.id}
              onClick={() => {
                setActive(x.id)
                openMap()
              }}
            >
              {'center' in x && x.center ? (
                <img src="/visitor-center.svg" width="48" alt="" />
              ) : x.icon ? (
                <img alt="" width="80" src={iconPath(park.slug, x.icon)} />
              ) : (
                <strong>P</strong>
              )}
              <span>
                <b>{x.name}</b>
                {x.note}
              </span>
            </button>
          ))}
        </div>
        <div className="map-panel">
          <dialog
            ref={dialog}
            open
            aria-modal={expanded || undefined}
            role={expanded ? 'dialog' : 'region'}
            aria-label="Park map"
            className={'frame' + (expanded ? ' expanded' : '')}
            onKeyDown={(e) => {
              if (!expanded || e.key !== 'Tab') return
              const controls = Array.from(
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
            <button
              id="reset"
              onClick={() => {
                setActive('')
                controller?.reset()
              }}
            >
              Show all
            </button>
            <button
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
                {activeRow?.name} · {activeRow?.note}
                {lot && ' · Park at ' + lot}
              </div>
            )}
          </dialog>
        </div>
      </div>
    </section>
  )
}

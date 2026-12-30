import { iconPath } from '../iconPath'
import Icon from './Icon'
import { useState, useEffect, useRef } from 'react'
import type { Park } from '../schema'
import type { Controller } from './terrain'
export default function Explorer({
  park: p,
  focus,
  route,
}: {
  park: Park
  focus?: { id: string; lot: string | null }
  route: string[]
}) {
  const [parking, toggle] = useState(false)
  const [active, set] = useState('')
  const [expanded, expand] = useState(false)
  const [controller, ready] = useState<Controller>()
  const [error, fail] = useState(false)
  const frame = useRef<HTMLDivElement>(null)
  const shown = useRef<typeof focus>(undefined)
  const lot = focus?.id === active ? focus.lot : null
  const rows = parking
    ? p.parking.map((lot, i) => ({
        ...lot,
        id: 'lot' + i,
        icon: '',
        note:
          (lot.capacity === null
            ? 'Capacity unknown'
            : lot.capacity + ' total spaces') +
          (lot.accessible ? ' · ' + lot.accessible + ' accessible' : ''),
      }))
    : p.places
  useEffect(() => {
    const node = frame.current!
    let instance: Controller | undefined,
      stop = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        import('./terrain')
          .then(({ init }) => {
            if (stop) return
            instance = init(
              node,
              p,
              (id) => {
                toggle(/^lot\d+$/.test(id))
                set(id)
                // On phones the list sits above the map, so leave the page still.
                if (matchMedia('(min-width: 851px)').matches)
                  document
                    .getElementById('row-' + id)
                    ?.scrollIntoView({ block: 'nearest' })
              },
              () => fail(true),
            )
            ready(instance)
          })
          .catch(() => fail(true))
      },
      { rootMargin: '350px' },
    )
    observer.observe(node)
    return () => {
      stop = true
      observer.disconnect()
      instance?.destroy()
    }
  }, [p])
  useEffect(() => {
    if (focus) {
      toggle(false)
      set(focus.id)
    }
  }, [focus])
  // Scroll only once the landmark list is back, since it sits above the map on
  // phones and changes its position.
  useEffect(() => {
    if (!focus || focus === shown.current || parking || active !== focus.id)
      return
    shown.current = focus
    frame.current?.scrollIntoView({ block: 'center' })
  }, [focus, parking, active])
  useEffect(() => {
    controller?.render(active, route, lot)
  }, [controller, parking, active, route, focus, lot])
  return (
    <section id="map">
      <div className="bar">
        <h2>
          {parking ? 'Parking' : 'Landmarks'} ({rows.length})
        </h2>
        <div className="tools">
          {p.parking
            .filter((l) => l.center)
            .map((lot) => (
              <button
                key={lot.name}
                onClick={() => {
                  toggle(true)
                  set('lot' + p.parking.indexOf(lot))
                  frame.current?.scrollIntoView({ block: 'nearest' })
                }}
              >
                <img src="/visitor-center.svg" alt="" />
                {lot.center}
              </button>
            ))}
          <button
            onClick={() => {
              toggle(!parking)
              set('')
            }}
          >
            {parking ? 'Show landmarks' : 'Parking lots'}
          </button>
        </div>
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
          <a href={p.parkingSource}>NPS parking ↗</a> · Reviewed{' '}
          {p.parkingChecked}
        </p>
      )}
      <div className="explore">
        <div id="landmarks">
          {rows.map((x) => (
            <button
              id={'row-' + x.id}
              key={x.id}
              aria-pressed={active === x.id}
              onClick={() => {
                set(x.id)
                frame.current?.scrollIntoView({ block: 'nearest' })
              }}
            >
              {'center' in x && x.center ? (
                <img src="/visitor-center.svg" width="48" alt="" />
              ) : x.icon ? (
                <img alt="" width="80" src={iconPath(p.slug, x.icon)} />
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
        <div
          className={'frame' + (expanded ? ' expanded' : '')}
          onKeyDown={(e) => {
            if (e.key === 'Escape') expand(false)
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
              set('')
              controller?.reset()
            }}
          >
            Show all
          </button>
          <button
            className="expand"
            title={expanded ? 'Close full screen' : 'Full screen'}
            aria-label={expanded ? 'Close full screen' : 'Full screen'}
            onClick={() => expand(!expanded)}
          >
            <Icon name={expanded ? 'close' : 'expand'} />
          </button>
          {active && (
            <div className="caption">
              {rows.find((x) => x.id === active)?.name} ·{' '}
              {rows.find((x) => x.id === active)?.note}
              {lot && ' · Park at ' + lot}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

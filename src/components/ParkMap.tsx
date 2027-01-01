'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Icon from './Icon'
import { passportRegions } from '../passport'
import type { MapPark, MapRegion } from '../server/parkMap'

export default function ParkMap({ regions }: { regions: MapRegion[] }) {
  const [selected, select] = useState<MapPark>()
  const [passport, setPassport] = useState<string>()
  // A new key returns every map to its full view.
  const [fullView, showFullView] = useState(0)
  const parks = regions.flatMap((region) => region.parks)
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

  return (
    <>
      <div
        className="passport-filter"
        role="group"
        aria-label="Highlight a passport region"
      >
        {passportRegions.map(({ id, name }) => {
          const count = parks.filter((p) => p.passport === id).length
          return (
            count > 0 && (
              <button
                key={id}
                type="button"
                data-passport={id}
                aria-pressed={passport === id}
                onClick={() => setPassport(passport === id ? undefined : id)}
              >
                <i />
                <span>{name}</span> <b>{count}</b>
              </button>
            )
          )
        })}
      </div>
      <div
        className="park-map-canvas"
        role="group"
        aria-label="Map of national parks"
        onKeyDown={(e) => {
          if (e.key === 'Escape' && selected) close()
        }}
      >
        <ParkMapViewport
          key={fullView}
          region={regions[0]}
          passport={passport}
          selected={selected}
          choose={select}
          card={
            selected && (
              <section
                key={selected.id}
                ref={card}
                className="park-map-card"
                aria-label={selected.name}
                tabIndex={-1}
              >
                <Image
                  src={selected.image}
                  alt=""
                  width={2172}
                  height={724}
                  sizes="(max-width: 1000px) 480px, 420px"
                  loading="eager"
                />
                <div>
                  <h2>{selected.name}</h2>
                  <p className="park-map-place">
                    {selected.region.replace(/ · USA$/, '')}
                  </p>
                  <p>{selected.hook}</p>
                  <a
                    className="park-map-guide"
                    href={'/parks/' + selected.slug}
                  >
                    Explore the park
                  </a>
                </div>
                <button
                  type="button"
                  className="park-map-close"
                  aria-label="Close preview"
                  onClick={close}
                >
                  <Icon name="close" />
                </button>
              </section>
            )
          }
        />
        <div className="park-map-insets">
          {regions.slice(1).map((region) => (
            <ParkMapViewport
              key={region.name + fullView}
              region={region}
              passport={passport}
              inset
              selected={selected}
              choose={select}
            />
          ))}
        </div>
      </div>
      {passport && (
        <section className="passport-parks" aria-labelledby="passport-name">
          <h2 id="passport-name">
            {passportRegions.find((r) => r.id === passport)!.name}
          </h2>
          <ul>
            {parks
              .filter((p) => p.passport === passport)
              .map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-label={`Show ${p.name} on the map`}
                    onClick={() => {
                      showFullView(fullView + 1)
                      select(p)
                    }}
                  >
                    <Image
                      src={p.image}
                      alt=""
                      width={2172}
                      height={724}
                      sizes="(max-width: 760px) 70vw, 360px"
                    />
                    {p.name}
                  </button>
                </li>
              ))}
          </ul>
        </section>
      )}
    </>
  )
}

const dot = (p: MapPark) => document.getElementById('park-dot-' + p.id)

type MapView = { x: number; y: number; scale: number }
const initialView: MapView = { x: 0, y: 0, scale: 1 }

function ParkMapViewport({
  region,
  passport,
  inset = false,
  selected,
  choose,
  card,
}: {
  region: MapRegion
  passport?: string
  inset?: boolean
  selected?: MapPark
  choose: (park: MapPark) => void
  card?: React.ReactNode
}) {
  const frame = useRef<HTMLDivElement>(null)
  const [view, setView] = useState(initialView)
  const current = useRef(initialView)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  const { width, height } = region

  function show(next: MapView) {
    const { scale } = next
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
    show({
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

  function centerOn(p: MapPark, scale: number) {
    show({
      scale,
      x: p.originX - width / scale / 2,
      y: p.originY - height / scale / 2,
    })
  }

  // A fingertip covers several crowded dots, so the first tap spreads them out.
  function press(p: MapPark, touch: boolean) {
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

  const visibleWidth = width / view.scale
  const visibleHeight = height / view.scale
  // Reduce the nationwide collision offset as the map zooms in.
  const locations = region.parks.map((p) => ({
    ...p,
    x: p.originX + (p.x - p.originX) / view.scale,
    y: p.originY + (p.y - p.originY) / view.scale,
  }))

  const spot = locations.find((p) => p.id === selected?.id)
  const spotX = spot ? ((spot.x - view.x) / visibleWidth) * 100 : 100
  const spotY = spot ? ((spot.y - view.y) / visibleHeight) * 100 : 50
  const cardTop = Math.max(0, Math.min(100, spotY))

  return (
    <div className={inset ? 'park-map-inset' : 'park-map-main'}>
      {inset && <span className="park-map-region">{region.name}</span>}
      {card && (
        <div
          className="park-map-popup"
          style={{
            // Open western parks over the plains, clear of the crowded west.
            ...(spotX < 50
              ? { left: `${Math.max(45, spotX + 4)}%` }
              : { right: `${Math.min(54, Math.max(0, 104 - spotX))}%` }),
            top: `${cardTop}%`,
            translate: `0 -${cardTop}%`,
          }}
        >
          {card}
        </div>
      )}
      <div
        ref={frame}
        className="park-map-geography"
        data-zoomed={view.scale > 1}
        style={{ aspectRatio: `${width}/${height}` }}
        onPointerDown={(e) => {
          if (
            e.button !== 0 ||
            current.current.scale <= 1 ||
            (e.target as Element).closest('button')
          )
            return
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          const previous = drag.current
          if (!previous || previous.id !== e.pointerId) return
          const box = e.currentTarget.getBoundingClientRect()
          const old = current.current
          show({
            ...old,
            x:
              old.x -
              ((e.clientX - previous.x) * width) / box.width / old.scale,
            y:
              old.y -
              ((e.clientY - previous.y) * height) / box.height / old.scale,
          })
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
        }}
        onPointerUp={() => {
          drag.current = null
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
        onLostPointerCapture={() => {
          drag.current = null
        }}
      >
        <svg
          viewBox={`${view.x} ${view.y} ${visibleWidth} ${visibleHeight}`}
          aria-hidden="true"
        >
          <g className="park-map-land">
            {region.land.map((group) => (
              <g
                key={group.passport}
                data-passport={group.passport}
                data-faded={!!passport && passport !== group.passport}
              >
                <path className="park-map-border" d={group.paths.join('')} />
                {group.paths.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>
            ))}
          </g>
          <g stroke="#4d5148" strokeWidth={1.1 / view.scale}>
            {locations
              .filter((p) => p.x !== p.originX || p.y !== p.originY)
              .map((p) => (
                <line
                  key={p.id}
                  data-faded={!!passport && passport !== p.passport}
                  x1={p.originX}
                  y1={p.originY}
                  x2={p.x}
                  y2={p.y}
                />
              ))}
          </g>
        </svg>
        {locations.map((p) => {
          const left = ((p.x - view.x) / visibleWidth) * 100
          const top = ((p.y - view.y) / visibleHeight) * 100
          return (
            <button
              key={p.id}
              id={'park-dot-' + p.id}
              className="park-map-marker"
              data-passport={p.passport}
              data-faded={!!passport && passport !== p.passport}
              type="button"
              aria-label={p.name}
              aria-pressed={selected?.id === p.id}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                zIndex: selected?.id === p.id ? 2 : undefined,
              }}
              hidden={left < 0 || left > 100 || top < 0 || top > 100}
              data-side={left > 50 ? 'left' : 'right'}
              onClick={(e) =>
                press(
                  p,
                  (e.nativeEvent as PointerEvent).pointerType === 'touch',
                )
              }
            >
              <span className="park-map-name">{p.name}</span>
            </button>
          )
        })}
        {!inset && (
          <div className="park-map-zoom" aria-label="Map zoom controls">
            <button
              type="button"
              aria-label="Zoom in"
              disabled={view.scale >= 10}
              onClick={() => zoomTo(view.scale * 1.5)}
            >
              +
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              disabled={view.scale <= 1}
              onClick={() => zoomTo(view.scale / 1.5)}
            >
              −
            </button>
          </div>
        )}
        {view.scale > 1 && (
          <button
            type="button"
            className="park-map-reset"
            aria-label={`Reset ${region.name} map`}
            onClick={() => show(initialView)}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  )
}

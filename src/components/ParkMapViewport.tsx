import type { MapPark, MapRegion } from '../server/parkMap'
import { useParkMapViewport } from './useParkMapViewport'

export default function ParkMapViewport({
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
  const {
    frame,
    view,
    pan,
    setPan,
    startPan,
    movePan,
    endPan,
    selectPark,
    reset,
  } = useParkMapViewport(region, choose)
  const { width, height } = region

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
        data-pan={pan}
        style={{ aspectRatio: `${width}/${height}` }}
        onPointerDown={startPan}
        onPointerMove={movePan}
        onPointerUp={endPan}
        onPointerCancel={endPan}
        onLostPointerCapture={endPan}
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
                selectPark(
                  p,
                  (e.nativeEvent as PointerEvent).pointerType === 'touch',
                )
              }
            >
              <span className="park-map-name">{p.name}</span>
            </button>
          )
        })}
        {view.scale > 1 && (
          <button
            type="button"
            className="park-map-pan"
            aria-pressed={pan}
            onClick={() => setPan(!pan)}
          >
            {pan ? 'Done panning' : 'Pan map'}
          </button>
        )}
        {view.scale > 1 && (
          <button
            type="button"
            className="park-map-reset"
            aria-label={`Reset ${region.name} map`}
            onClick={reset}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  )
}

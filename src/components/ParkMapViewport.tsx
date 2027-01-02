import type { RefObject } from 'react'
import type { MapPark, MapRegion } from '../server/parkMap'
import ParkMapLand from './ParkMapLand'
import ParkMapMarker from './ParkMapMarker'
import ParkMapPopup from './ParkMapPopup'
import { useParkMapViewport } from './useParkMapViewport'

const FULL_PERCENT = 100

export default function ParkMapViewport({
  region,
  passport,
  inset = false,
  selected,
  marker,
  choose,
  card,
}: {
  region: MapRegion
  passport?: string
  inset?: boolean
  selected?: MapPark
  marker: RefObject<HTMLButtonElement | null>
  choose: (park: MapPark) => void
  card?: React.ReactNode
}) {
  const { frame, view, pan, setPan, selectPark, reset } = useParkMapViewport(
    region,
    choose,
  )
  const { width, height } = region

  const visibleWidth = width / view.scale
  const visibleHeight = height / view.scale
  // Reduce marker collision offsets as the map zooms in.
  const locations = region.parks.map((park) => {
    const x = park.originX + (park.x - park.originX) / view.scale
    const y = park.originY + (park.y - park.originY) / view.scale
    return {
      ...park,
      x,
      y,
      left: ((x - view.x) / visibleWidth) * FULL_PERCENT,
      top: ((y - view.y) / visibleHeight) * FULL_PERCENT,
    }
  })
  const spot = locations.find((park) => park.id === selected?.id)

  return (
    <div className={inset ? 'park-map-inset' : 'park-map-main'}>
      {inset && <span className="park-map-region">{region.name}</span>}
      {card && <ParkMapPopup spot={spot}>{card}</ParkMapPopup>}
      <div
        ref={frame}
        className="park-map-geography"
        data-zoomed={view.scale > 1}
        data-pan={pan}
        style={{ aspectRatio: `${width}/${height}` }}
      >
        <ParkMapLand
          land={region.land}
          locations={locations}
          passport={passport}
          scale={view.scale}
          viewBox={[view.x, view.y, visibleWidth, visibleHeight].join(' ')}
        />
        {locations.map((park) => (
          <ParkMapMarker
            key={park.id}
            park={park}
            left={park.left}
            top={park.top}
            passport={passport}
            selected={selected?.id === park.id}
            ref={selected?.id === park.id ? marker : undefined}
            selectPark={selectPark}
          />
        ))}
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

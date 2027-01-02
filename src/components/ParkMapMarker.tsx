import type { Ref } from 'react'
import type { MapPark } from '../server/parkMap'

const FULL_PERCENT = 100
const MAP_MIDPOINT = 50

export default function ParkMapMarker({
  park,
  left,
  top,
  passport,
  selected,
  ref,
  selectPark,
}: {
  park: MapPark
  left: number
  top: number
  passport?: string
  selected: boolean
  ref?: Ref<HTMLButtonElement>
  selectPark: (park: MapPark, touch: boolean) => void
}) {
  return (
    <button
      ref={ref}
      className="park-map-marker"
      data-passport={park.passport}
      data-faded={!!passport && passport !== park.passport}
      type="button"
      aria-label={park.name}
      aria-pressed={selected}
      style={{
        left: `${left}%`,
        top: `${top}%`,
        zIndex: selected ? 2 : undefined,
      }}
      hidden={left < 0 || left > FULL_PERCENT || top < 0 || top > FULL_PERCENT}
      data-side={left > MAP_MIDPOINT ? 'left' : 'right'}
      onClick={(e) =>
        selectPark(
          park,
          (e.nativeEvent as PointerEvent).pointerType === 'touch',
        )
      }
    >
      <span className="park-map-name">{park.name}</span>
    </button>
  )
}

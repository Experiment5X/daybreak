import type { MapPark } from '../server/parkMap'

export default function ParkMapMarker({
  park,
  left,
  top,
  passport,
  selected,
  selectPark,
}: {
  park: MapPark
  left: number
  top: number
  passport?: string
  selected: boolean
  selectPark: (park: MapPark, touch: boolean) => void
}) {
  return (
    <button
      id={'park-dot-' + park.id}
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
      hidden={left < 0 || left > 100 || top < 0 || top > 100}
      data-side={left > 50 ? 'left' : 'right'}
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

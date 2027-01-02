import { passportRegions } from '../passport'
import type { MapPark } from '../server/parkMap'

export default function PassportParkFilter({
  parks,
  passport,
  onChange,
}: {
  parks: MapPark[]
  passport?: string
  onChange: (passport?: string) => void
}) {
  return (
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
              onClick={() => onChange(passport === id ? undefined : id)}
            >
              <i />
              <span>{name}</span> <b>{count}</b>
            </button>
          )
        )
      })}
    </div>
  )
}

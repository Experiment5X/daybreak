import type { MapPark, MapRegion } from '../server/parkMap'

const LEADER_LINE_WIDTH = 1.1

export default function ParkMapLand({
  land,
  locations,
  passport,
  scale,
  viewBox,
}: {
  land: MapRegion['land']
  locations: MapPark[]
  passport?: string
  scale: number
  viewBox: string
}) {
  return (
    <svg viewBox={viewBox} aria-hidden="true">
      <g className="park-map-land">
        {land.map((group) => (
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
      <g stroke="#4d5148" strokeWidth={LEADER_LINE_WIDTH / scale}>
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
  )
}

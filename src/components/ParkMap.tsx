'use client'

import { useState } from 'react'
import ParkMapCard from './ParkMapCard'
import PassportParkFilter from './PassportParkFilter'
import PassportParkList from './PassportParkList'
import { useParkMapSelection } from './useParkMapSelection'
import ParkMapViewport from './ParkMapViewport'
import type { MapPark, MapRegion } from '../server/parkMap'

export default function ParkMap({ regions }: { regions: MapRegion[] }) {
  const { selected, select, card, marker, close } = useParkMapSelection()
  const [passport, setPassport] = useState<string>()
  // A new key returns every map to its full view.
  const [fullView, showFullView] = useState(0)
  const parks = regions.flatMap((region) => region.parks)

  function showPark(park: MapPark) {
    showFullView((view) => view + 1)
    select(park)
  }

  return (
    <>
      <PassportParkFilter
        parks={parks}
        passport={passport}
        onChange={setPassport}
      />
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
          marker={marker}
          choose={select}
          card={
            selected && (
              <ParkMapCard
                key={selected.id}
                selected={selected}
                card={card}
                close={close}
              />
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
              marker={marker}
              choose={select}
            />
          ))}
        </div>
      </div>
      {passport && (
        <PassportParkList parks={parks} passport={passport} choose={showPark} />
      )}
    </>
  )
}

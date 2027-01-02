import type { Ref } from 'react'
import type { Park } from '../schema'
import { iconPath } from '../iconPath'

export function parkingRows(park: Park) {
  return park.parking.map((lot, i) => ({
    ...lot,
    id: 'lot' + i,
    icon: '',
    note:
      (lot.capacity === null
        ? 'Capacity unknown'
        : lot.capacity + ' total spaces') +
      (lot.accessible ? ' · ' + lot.accessible + ' accessible' : ''),
  }))
}
export type Landmark =
  Park['places'][number] | ReturnType<typeof parkingRows>[number]
function LandmarkIcon({ row, slug }: { row: Landmark; slug: string }) {
  if ('center' in row && row.center)
    return <img src="/visitor-center.svg" width="48" alt="" />
  if (row.icon) return <img alt="" width="80" src={iconPath(slug, row.icon)} />
  return <strong>P</strong>
}
function LandmarkRow({
  row: x,
  slug,
  active,
  ref,
  select,
}: {
  row: Landmark
  slug: string
  active: boolean
  ref?: Ref<HTMLButtonElement>
  select: () => void
}) {
  return (
    <button ref={ref} type="button" aria-pressed={active} onClick={select}>
      <LandmarkIcon row={x} slug={slug} />
      <span>
        <b>{x.name}</b>
        {x.note}
      </span>
    </button>
  )
}
export function LandmarkList({
  rows,
  slug,
  active,
  selectedRow,
  select,
}: {
  rows: Landmark[]
  slug: string
  active: string
  selectedRow: Ref<HTMLButtonElement>
  select: (id: string) => void
}) {
  return (
    <div id="landmarks">
      {rows.map((row) => (
        <LandmarkRow
          key={row.id}
          row={row}
          slug={slug}
          active={active === row.id}
          ref={active === row.id ? selectedRow : undefined}
          select={() => select(row.id)}
        />
      ))}
    </div>
  )
}
export function MapLegend({ park, parking }: { park: Park; parking: boolean }) {
  return (
    <>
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
    </>
  )
}
export function ExplorerToolbar({
  park,
  parking,
  count,
  selectLot,
  toggleParking,
}: {
  park: Park
  parking: boolean
  count: number
  selectLot: (id: string) => void
  toggleParking: () => void
}) {
  return (
    <div className="bar">
      <h2>
        {parking ? 'Parking' : 'Landmarks'} ({count})
      </h2>
      <div className="tools">
        {park.parking
          .filter((l) => l.center)
          .map((lot) => (
            <button
              type="button"
              key={lot.name}
              onClick={() => selectLot('lot' + park.parking.indexOf(lot))}
            >
              <img src="/visitor-center.svg" alt="" />
              {lot.center}
            </button>
          ))}
        <button type="button" onClick={toggleParking}>
          {parking ? 'Show landmarks' : 'Parking lots'}
        </button>
      </div>
    </div>
  )
}
export function MapViewSwitch({
  list,
  setList,
}: {
  list: boolean
  setList: (list: boolean) => void
}) {
  return (
    <div className="map-view-switch" role="group" aria-label="Landmark view">
      <button type="button" aria-pressed={!list} onClick={() => setList(false)}>
        Map
      </button>
      <button type="button" aria-pressed={list} onClick={() => setList(true)}>
        List
      </button>
    </div>
  )
}

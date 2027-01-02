import type { Park } from '../schema'
import MapPanel from './ExplorerMapPanel'
import {
  ExplorerToolbar,
  LandmarkList,
  MapLegend,
  MapViewSwitch,
  parkingRows,
} from './ExplorerLandmarks'
import { useExplorer, type Focus } from './useExplorer'

export default function Explorer({
  park,
  focus,
  route,
}: {
  park: Park
  focus?: Focus
  route: string[]
}) {
  const map = useExplorer(park, focus, route)
  const rows = map.parking ? parkingRows(park) : park.places
  return (
    <section id="map">
      <ExplorerToolbar
        park={park}
        parking={map.parking}
        count={rows.length}
        selectLot={map.selectLot}
        toggleParking={map.toggleParking}
      />
      <MapViewSwitch list={map.list} setList={map.setList} />
      <MapLegend park={park} parking={map.parking} />
      <div className="explore" data-view={map.list ? 'list' : 'map'}>
        <LandmarkList
          rows={rows}
          slug={park.slug}
          active={map.active}
          selectedRow={map.selectedRow}
          select={map.select}
        />
        <MapPanel
          {...map.refs}
          error={map.error}
          active={rows.find((row) => row.id === map.active)}
          lot={map.lot}
          reset={map.reset}
        />
      </div>
    </section>
  )
}

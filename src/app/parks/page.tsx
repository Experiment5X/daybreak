import Brand from '../../components/Brand'
import Catalog from '../../components/Catalog'
import Panorama from '../../components/Panorama'
import { catalog, heroPath } from '../../server/parks'
export default function ParkCatalog() {
  return (
    <>
      <header>
        <Brand />
        <a href="/">Map</a>
        <a href="/parks" aria-current="page">
          All parks
        </a>
      </header>
      <main className="home panorama-home">
        <Panorama title="Plan a national park trip">
          Illustrated guides with day-by-day plans, maps and current park
          alerts. Free, with no sign-in.
        </Panorama>
        <Catalog
          parks={catalog().map((p) => ({ ...p, image: heroPath(p.slug) }))}
        />
      </main>
      <footer>
        Daybreak is independent and not affiliated with the National Park
        Service. Alerts come from the National Park Service and forecasts from
        the National Weather Service.
      </footer>
    </>
  )
}

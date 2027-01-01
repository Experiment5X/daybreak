import Brand from '../components/Brand'
import ParkMap from '../components/ParkMap'
import { parkMap } from '../server/parkMap'

export default function Home() {
  const regions = parkMap()
  return (
    <>
      <header>
        <Brand />
        <a href="/" aria-current="page">
          Map
        </a>
        <a href="/parks">All parks</a>
      </header>
      <main className="home park-map-home">
        <ParkMap regions={regions}>
          <h1>Explore the national parks</h1>
          <p className="lede">
            Discover all{' '}
            {regions.reduce((count, region) => count + region.parks.length, 0)}{' '}
            national parks and plan your next adventure.
          </p>
        </ParkMap>
      </main>
      <footer>
        Daybreak is independent and not affiliated with the National Park
        Service. Alerts come from the National Park Service and forecasts from
        the National Weather Service.
      </footer>
    </>
  )
}

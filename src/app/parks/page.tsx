import Brand from '../../components/Brand'
import Catalog from '../../components/Catalog'
import Panorama from '../../components/Panorama'
import { catalog, heroPath } from '../../server/parks'
import { parkMap } from '../../server/parkMap'
export default function ParkCatalog() {
  // Sequoia and Kings Canyon share a guide, so count parks as the map does.
  const count = parkMap().flatMap((region) => region.parks).length
  return (
    <>
      <header>
        <Brand />
        <a href="/parks" aria-current="page">
          List
        </a>
        <a href="/">Map</a>
      </header>
      <main className="home panorama-home">
        <Panorama title="Explore the national parks">
          Discover all {count} national parks and plan your next adventure.
        </Panorama>
        <Catalog
          parks={catalog().map((p) => ({ ...p, image: heroPath(p.slug) }))}
        />
      </main>
    </>
  )
}

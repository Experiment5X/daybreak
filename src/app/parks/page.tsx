import Image from 'next/image'
import Brand from '../../components/Brand'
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
      <main className="home">
        <h1>Plan a national park trip</h1>
        <p className="lede">
          Illustrated guides with day-by-day plans, maps and current park
          alerts. Free, with no sign-in.
        </p>
        <ul className="catalog">
          {catalog().map((p, i) => (
            <li key={p.slug}>
              <div className="art">
                {/* Phones crop to 2:1, so the picture is drawn 1.5x its box. */}
                <Image
                  src={heroPath(p.slug)}
                  alt=""
                  width={2172}
                  height={724}
                  sizes="(max-width: 760px) 135vw, (max-width: 1311px) 44vw, 574px"
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
              </div>
              <small>{p.region.replace(/ · USA$/, '')}</small>
              <h2>
                <a href={'/parks/' + p.slug}>{p.name}</a>
              </h2>
              <p>{p.hook}</p>
            </li>
          ))}
        </ul>
      </main>
      <footer>
        Daybreak is independent and not affiliated with the National Park
        Service. Alerts come from the National Park Service and forecasts from
        the National Weather Service.
      </footer>
    </>
  )
}

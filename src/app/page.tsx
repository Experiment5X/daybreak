import Image from 'next/image'
import Brand from '../components/Brand'
import { catalog } from '../server/parks'
export default function Home() {
  return (
    <>
      <header>
        <Brand />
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
                  src={'/parks/' + p.slug + '/hero.png'}
                  alt=""
                  width={2172}
                  height={724}
                  sizes="(max-width: 760px) 135vw, (max-width: 1311px) 44vw, 574px"
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
              </div>
              <small>{p.region}</small>
              <h2>
                <a href={'/parks/' + p.slug}>{p.name}</a>
              </h2>
              <p>{p.hook}</p>
              <ul className="sights" aria-label="Landmarks">
                {p.landmarks.map((x) => (
                  <li key={x.name}>
                    <img
                      src={'/parks/' + p.slug + '/' + x.icon + '.svg'}
                      alt=""
                    />
                    {x.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="next">More parks are on the way</li>
        </ul>
      </main>
      <footer>
        Parkside is independent and not affiliated with the National Park
        Service. Alerts come from the National Park Service and forecasts from
        the National Weather Service.
      </footer>
    </>
  )
}

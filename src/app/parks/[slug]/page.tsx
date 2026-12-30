import { park, slugs } from '../../../server/parks'
import { notFound } from 'next/navigation'
import Guide from '../../../components/Guide'
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }))
}
export default async function ParkPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const p = park((await params).slug)
  if (!p) notFound()
  const base = '/parks/' + p.slug + '/'
  return (
    <>
      <header>
        <strong>
          <a href="/" aria-label="Parkside home">
            <svg width="42" height="26" viewBox="0 0 42 26" aria-hidden="true">
              <path
                d="M2 23L14 9L24 21M18 14L27 4L40 23"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
              />
            </svg>{' '}
            Parkside
          </a>
        </strong>
        <a href="#overview">Overview</a>
        <a href="#stay">Trip ideas</a>
        <a href="#map">Map</a>
        <a
          href={
            'https://www.nps.gov/' + p.code + '/planyourvisit/conditions.htm'
          }
        >
          Park alerts ↗
        </a>
      </header>
      <main id="overview">
        <img src={base + 'hero.png'} alt={p.heroAlt} />
        <article>
          <img
            className="locator"
            src={base + 'locator.svg'}
            alt={p.locatorAlt}
          />
          <small>{p.region}</small>
          <h1>{p.name}</h1>
          <p>{p.overview}</p>
        </article>
        <aside>
          <small>Recommended stay</small>
          <h2>{p.stay}</h2>
          <p>{p.reason}</p>
        </aside>
        <Guide key={p.slug} park={p} />
      </main>
    </>
  )
}

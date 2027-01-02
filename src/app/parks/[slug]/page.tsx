import { park, slugs, heroPath } from '../../../server/parks'
import { heroTheme } from '../../../server/heroTheme'
import { notFound } from 'next/navigation'
import Brand from '../../../components/Brand'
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
  const theme = await heroTheme(p.slug)
  return (
    <>
      <div className="park-hero" style={theme}>
        <header>
          <Brand />
          <a href="/parks">Park List</a>
          <a href="/">Map</a>
          <a href="#overview">Overview</a>
          <a href="#map">Park map</a>
          <a href="#stay">Trip ideas</a>
          <a
            href={
              'https://www.nps.gov/' + p.code + '/planyourvisit/conditions.htm'
            }
          >
            Park alerts ↗
          </a>
        </header>
        <img src={heroPath(p.slug)} alt={p.heroAlt} />
      </div>
      <main id="overview">
        <nav className="guide-nav" aria-label="Guide sections">
          <a href="#overview">Overview</a>
          <a href="#map">Park map</a>
          <a href="#stay">Trip ideas</a>
        </nav>
        <article>
          <img
            className="locator"
            src={base + 'locator.svg'}
            alt={p.locatorAlt}
          />
          <small>
            {p.region.replace(/ · USA$/, '')} – Est.{' '}
            {p.established.match(/\d{4}/)?.[0]}
          </small>
          <h1>{p.name}</h1>
          <p>{p.overview}</p>
        </article>
        <aside>
          <small>Recommended stay</small>
          <h2>{p.stay}</h2>
          <p>{p.reason}</p>
        </aside>
        {p.notices && (
          <div className="notices" role="region" aria-label="Before you go">
            {p.notices.map((n) => (
              <p key={n.title}>
                <b>{n.title}.</b> {n.text}{' '}
                <a href={n.source} aria-label={'NPS details: ' + n.title}>
                  NPS details ↗
                </a>
              </p>
            ))}
          </div>
        )}
        <Guide key={p.slug} park={p} />
      </main>
    </>
  )
}

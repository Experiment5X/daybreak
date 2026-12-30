import { catalog } from '../server/parks'
export default function Home() {
  return (
    <div className="home">
      <small>Parkside</small>
      <h1>National park guides</h1>
      {catalog().map((p) => (
        <a key={p.slug} href={'/parks/' + p.slug}>
          <img src={'/parks/' + p.slug + '/hero.png'} alt={p.heroAlt} />
          <h2>{p.name} ↗</h2>
          <small>{p.region}</small>
        </a>
      ))}
    </div>
  )
}

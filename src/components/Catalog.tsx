'use client'
import { useState } from 'react'
import Image from 'next/image'
import type { catalog } from '../server/parks'
type Entry = ReturnType<typeof catalog>[number] & { image: string }
// The joint guide lists two dates, "… (Sequoia) and … (Kings Canyon)".
const founded = (p: Entry) => Date.parse(p.established.split(' (')[0])
const sorts: Record<
  string,
  { compare: (a: Entry, b: Entry) => number; note?: (p: Entry) => string }
> = {
  'A–Z': { compare: (a, b) => a.name.localeCompare(b.name, 'en') },
  'Shortest stay': {
    // Stays without a number of days start with a letter, so they come last.
    compare: (a, b) => a.stay.localeCompare(b.stay, 'en', { numeric: true }),
    note: (p) => p.stay,
  },
  Oldest: {
    compare: (a, b) => founded(a) - founded(b),
    note: (p) => 'Established ' + p.established,
  },
  'Most visited': {
    compare: (a, b) => b.visits - a.visits,
    note: (p) => p.visits.toLocaleString('en-US') + ' visits in 2025',
  },
}
export default function Catalog({ parks }: { parks: Entry[] }) {
  const [sort, setSort] = useState('A–Z')
  const { compare, note } = sorts[sort]
  return (
    <>
      <div className="sort" role="group" aria-labelledby="sort-label">
        <span id="sort-label">Sort by</span>
        <div>
          {Object.keys(sorts).map((s) => (
            <button
              key={s}
              aria-pressed={s === sort}
              onClick={() => setSort(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <ul className="catalog">
        {[...parks].sort(compare).map((p, i) => (
          <li key={p.slug}>
            <div className="art">
              {/* Phones crop to 2:1, so the picture is drawn 1.5x its box. */}
              <Image
                src={p.image}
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
            {note && <p className="fact">{note(p)}</p>}
            <p>{p.hook}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

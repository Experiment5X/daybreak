import Image from 'next/image'
import { passportRegions } from '../passport'
import type { MapPark } from '../server/parkMap'

export default function PassportParkList({
  parks,
  passport,
  choose,
}: {
  parks: MapPark[]
  passport: string
  choose: (park: MapPark) => void
}) {
  return (
    <section className="passport-parks" aria-labelledby="passport-name">
      <h2 id="passport-name">
        {passportRegions.find((r) => r.id === passport)!.name}
      </h2>
      <ul>
        {parks
          .filter((p) => p.passport === passport)
          .map((p) => (
            <li key={p.id}>
              <button
                type="button"
                aria-label={`Show ${p.name} on the map`}
                onClick={() => choose(p)}
              >
                <Image
                  src={p.image}
                  alt=""
                  width={2172}
                  height={724}
                  sizes="(max-width: 760px) 70vw, 360px"
                />
                {p.name}
              </button>
            </li>
          ))}
      </ul>
    </section>
  )
}

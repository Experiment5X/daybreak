import Image from 'next/image'
import type { RefObject } from 'react'
import Icon from './Icon'
import type { MapPark } from '../server/parkMap'

export default function ParkMapCard({
  selected,
  card,
  close,
}: {
  selected: MapPark
  card: RefObject<HTMLElement | null>
  close: () => void
}) {
  return (
    <section
      key={selected.id}
      ref={card}
      className="park-map-card"
      aria-label={selected.name}
      tabIndex={-1}
    >
      <Image
        src={selected.image}
        alt=""
        width={2172}
        height={724}
        sizes="(max-width: 1000px) 480px, 420px"
        loading="eager"
      />
      <div>
        <h2>{selected.name}</h2>
        <p className="park-map-place">
          {selected.region.replace(/ · USA$/, '')}
        </p>
        <p>{selected.hook}</p>
        <a className="park-map-guide" href={'/parks/' + selected.slug}>
          Explore the park
        </a>
      </div>
      <button
        type="button"
        className="park-map-close"
        aria-label="Close preview"
        onClick={close}
      >
        <Icon name="close" />
      </button>
    </section>
  )
}

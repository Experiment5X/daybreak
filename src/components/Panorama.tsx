import type { ReactNode } from 'react'
import Image from 'next/image'
import panorama from '../../public/panorama.webp'

export default function Panorama({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="panorama">
      <h1>{title}</h1>
      <p className="lede">{children}</p>
      <Image
        src={panorama}
        alt="Mount Rainier, Yosemite, the Grand Canyon, Yellowstone, the Great Smoky Mountains and Acadia joined in one illustrated landscape"
        sizes="(max-width: 760px) 900px, 100vw"
        loading="eager"
        fetchPriority="high"
      />
    </div>
  )
}

import {
  fitProjection,
  inContiguousUS,
  polygonRings,
  projection,
  ringPath,
  states,
  type Point,
} from '../geography.ts'
import { passportRegion, passportRegions } from '../passport.ts'
import { catalog, heroPath, park } from './parks.ts'

const SAMOA_FIPS = 60
const SAMOA_MAIN_ISLAND_LONGITUDE = -170
const REGION_PADDING = 32
const DOT_SPACING = 14
const MAX_SPIRAL_ATTEMPTS = 400
const GOLDEN_ANGLE = 2.399963
const MARKER_EDGE_PADDING = 9
const CORNER_CUT_FRACTION = 0.25

export type MapPark = {
  id: string
  slug: string
  name: string
  region: string
  passport: string
  hook: string
  image: string
  x: number
  y: number
  originX: number
  originY: number
}
export type MapRegion = {
  name: string
  width: number
  height: number
  land: { passport: string; paths: string[] }[]
  parks: MapPark[]
}

const regions = [
  {
    name: 'Contiguous United States',
    state: 0,
    width: 760,
    height: 460,
    lon: -96,
    lat: 38,
  },
  { name: 'Alaska', state: 2, width: 220, height: 145, lon: -150, lat: 64 },
  { name: 'Hawaiʻi', state: 15, width: 220, height: 96, lon: -157, lat: 20 },
  {
    name: 'American Samoa',
    state: SAMOA_FIPS,
    width: 220,
    height: 96,
    lon: -170,
    lat: -14,
    // Its outline has only 12 points, too few to draw large.
    margin: 130,
  },
  {
    name: 'U.S. Virgin Islands',
    state: 78,
    width: 220,
    height: 96,
    lon: -65,
    lat: 18,
  },
]

// Cuts each corner of a closed ring, a quarter of the way along its sides.
function soften(ring: number[][]) {
  const cut = ring.slice(1).flatMap(([x, y], i) => {
    const [fromX, fromY] = ring[i]
    return [
      [
        fromX + (x - fromX) * CORNER_CUT_FRACTION,
        fromY + (y - fromY) * CORNER_CUT_FRACTION,
      ],
      [
        x + (fromX - x) * CORNER_CUT_FRACTION,
        y + (fromY - y) * CORNER_CUT_FRACTION,
      ],
    ]
  })
  return [...cut, cut[0]]
}

// One dot for each park. Sequoia and Kings Canyon share a guide.
function parkMarkers() {
  return catalog().flatMap((entry) => {
    const data = park(entry.slug)!
    const [state, lng, lat] = data.locator
    const base = {
      slug: entry.slug,
      name: entry.name,
      region: entry.region,
      hook: entry.hook,
      image: heroPath(entry.slug),
      passport: passportRegion(state),
      state,
    }
    if (entry.slug === 'sequoia-kings-canyon') {
      const grant = data.places.find((p) => p.name === 'General Grant Tree')!
      return [
        { ...base, id: 'sequoia', name: 'Sequoia', lng, lat },
        {
          ...base,
          id: 'kings-canyon',
          name: 'Kings Canyon',
          lng: grant.lng,
          lat: grant.lat,
        },
      ]
    }
    return [{ ...base, id: entry.slug, lng, lat }]
  })
}

function stateRings({ id, geometry }: (typeof states)[number]) {
  const rings = polygonRings(geometry)
  if (Number(id) !== SAMOA_FIPS) return rings
  // American Samoa's small eastern islands are 60 miles out, which would
  // leave its inset mostly ocean, so it shows the main island alone.
  return rings
    .filter((ring) => ring[0][0] < SAMOA_MAIN_ISLAND_LONGITUDE)
    .map((ring) => soften(soften(ring)))
}

// Spiral outward to the nearest free spot so a dot stays by its park.
// A leader line connects any displaced dot to its geographic position.
function freeSpot(
  [originX, originY]: Point,
  taken: MapPark[],
  width: number,
  height: number,
) {
  let x = originX
  let y = originY
  const isFree = () =>
    taken.every((other) => Math.hypot(other.x - x, other.y - y) >= DOT_SPACING)
  for (let attempt = 0; attempt < MAX_SPIRAL_ATTEMPTS && !isFree(); attempt++) {
    const angle = attempt * GOLDEN_ANGLE
    const radius = Math.sqrt(attempt + 1)
    x = Math.max(
      MARKER_EDGE_PADDING,
      Math.min(width - MARKER_EDGE_PADDING, originX + Math.cos(angle) * radius),
    )
    y = Math.max(
      MARKER_EDGE_PADDING,
      Math.min(
        height - MARKER_EDGE_PADDING,
        originY + Math.sin(angle) * radius,
      ),
    )
  }
  return { x, y }
}

function mapRegion(
  {
    name,
    state,
    width,
    height,
    lon,
    lat,
    margin = REGION_PADDING,
  }: (typeof regions)[number],
  markers: ReturnType<typeof parkMarkers>,
): MapRegion {
  const mainland = state === 0
  const includes = (id: number) =>
    mainland ? inContiguousUS(id) : id === state
  const project = projection(mainland, lon, lat)
  const shapes = states
    .filter((s) => includes(Number(s.id)))
    .map((s) => ({
      passport: passportRegion(Number(s.id)),
      rings: stateRings(s).map((ring) => ring.map(project)),
    }))
  const toPixel = fitProjection(
    shapes.flatMap(({ rings }) => rings.flat()),
    width,
    height,
    margin,
    REGION_PADDING,
  )
  const parks: MapPark[] = []
  for (const { state, lng, lat, ...p } of markers) {
    if (!includes(state)) continue
    const origin = toPixel(project([lng, lat]))
    const [originX, originY] = origin
    const spot = freeSpot(origin, parks, width, height)
    parks.push({ ...p, ...spot, originX, originY })
  }
  const paths = shapes.map(({ passport, rings }) => ({
    passport,
    path: rings.map((ring) => ringPath(ring, toPixel, 1)).join(''),
  }))
  const land = passportRegions
    .map(({ id }) => ({
      passport: id,
      paths: paths.filter((p) => p.passport === id).map((p) => p.path),
    }))
    .filter((group) => group.paths.length)
  return { name, width, height, land, parks }
}

export function parkMap(): MapRegion[] {
  const markers = parkMarkers()
  return regions.map((region) => mapRegion(region, markers))
}

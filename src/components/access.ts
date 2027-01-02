import type { Park } from '../schema'
import type { Point } from './camera'

const ACCESS_MARKER_LIFT = 800
const GROUP_HORIZONTAL_GAP = 76
const GROUP_VERTICAL_GAP = 36

type Map = {
  project: (point: Point) => number[]
  fit: (points: Point[]) => void
  deepest: () => boolean
  add: (
    point: Point,
    element: HTMLElement,
    lift: number,
    press: () => void,
  ) => void
}

// Co-located parking and information points share one badge. At low zoom,
// keep the visitor center visible and group nearby lots behind it.
export function accessLayer(map: Map, park: Park, pick: (id: string) => void) {
  const lots = park.parking
    .map((lot, i) => ({ ...lot, id: 'lot' + i }))
    .sort((a, b) => Number(!!b.center) - Number(!!a.center))
  return function draw(active: string) {
    const groups = groupNearbyLots(lots, map)
    for (const group of groups) {
      const lot = group.find((x) => x.id === active) ?? group[0]
      const multiple = group.length > 1
      const marker = parkingMarker(lot, group.length, active)
      map.add(lot, marker, ACCESS_MARKER_LIFT, () => {
        if (multiple && !map.deepest()) map.fit(group)
        else pick(lot.id)
      })
    }
  }
}

type Lot = Park['parking'][number] & { id: string }
function groupNearbyLots(lots: Lot[], map: Map) {
  const groups: (typeof lots)[] = []
  for (const lot of lots) {
    const [x, y] = map.project(lot)
    const group = groups.find(([anchor]) => {
      const [otherX, otherY] = map.project(anchor)
      return (
        Math.abs(x - otherX) < GROUP_HORIZONTAL_GAP &&
        Math.abs(y - otherY) < GROUP_VERTICAL_GAP
      )
    })
    if (group) group.push(lot)
    else groups.push([lot])
  }
  return groups
}

function parkingMarker(lot: Lot, count: number, active: string) {
  const multiple = count > 1
  const badge = document.createElement('div')
  badge.className = 'access-badge'
  if (lot.center) {
    const center = document.createElement('img')
    center.src = '/visitor-center.svg'
    center.alt = ''
    badge.append(center)
  }
  const parking = document.createElement('b')
  parking.textContent = multiple ? 'P ×' + count : 'P'
  badge.append(parking)
  const name = multiple
    ? (lot.center ? lot.center + ' · ' : '') + count + ' parking lots · Zoom in'
    : lot.name +
      ' · ' +
      (lot.capacity === null
        ? 'Capacity unknown'
        : lot.capacity + ' total spaces')
  const tip = document.createElement('span')
  tip.className = 'map-tip'
  tip.textContent = name
  const marker = document.createElement('div')
  marker.className = 'access' + (active === lot.id ? ' chosen' : '')
  marker.setAttribute('aria-label', name)
  marker.append(badge, tip)
  return marker
}

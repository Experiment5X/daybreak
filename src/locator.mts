import { writeFileSync } from 'node:fs'
import {
  fitProjection,
  inContiguousUS,
  polygonRings,
  projection,
  ringPath,
  states,
} from './geography.ts'
import { park } from './server/parks.ts'

const width = 300
const height = 188
const PADDING = 20

export function locator(state: number, longitude: number, latitude: number) {
  const mainland = inContiguousUS(state)
  const project = projection(mainland, longitude, latitude)
  const region = states.filter(({ id }) =>
    mainland ? inContiguousUS(Number(id)) : Number(id) === state,
  )
  const shapes = region.map(({ id, geometry }) => ({
    active: Number(id) === state,
    rings: polygonRings(geometry).map((ring) => ring.map(project)),
  }))

  const points = shapes.flatMap(({ rings }) => rings.flat())
  const toPixel = fitProjection(points, width, height, PADDING, PADDING)
  const land = shapes.map(({ active, rings }) => {
    const fill = active ? '#519883' : '#c7dcd5'
    const path = rings.map((ring) => ringPath(ring, toPixel, 2)).join('')
    return `<path fill="${fill}" d="${path}"/>`
  })
  const [x, y] = toPixel(project([longitude, latitude]))

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
  <g stroke="white" stroke-width="1.2" fill-rule="evenodd">${land.join('\n')}</g>
  <circle cx="${x}" cy="${y}" r="9" fill="#ce5021" stroke="white" stroke-width="3"/></svg>`
}

if (import.meta.main) {
  writeFileSync(
    'design/location.svg',
    locator(...park('guadalupe-mountains')!.locator),
  )
  writeFileSync(
    'design/hawaii.svg',
    locator(...park('hawaii-volcanoes')!.locator),
  )
}

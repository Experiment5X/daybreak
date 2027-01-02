import { writeFileSync } from 'node:fs'
import {
  fitProjection,
  inContiguousUS,
  polygonRings,
  projection,
  ringPath,
  states,
} from './geography.ts'

const width = 300
const height = 188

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
  const toPixel = fitProjection(points, width, height, 20, 20)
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
  writeFileSync('design/location.svg', locator(48, -104.86, 31.93))
  writeFileSync('design/hawaii.svg', locator(15, -155.29, 19.41))
}

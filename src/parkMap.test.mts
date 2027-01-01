import { test } from 'node:test'
import assert from 'node:assert/strict'
import { passportRegions } from './passport.ts'
import { parkMap } from './server/parkMap.ts'

test('every state and park has a passport region', () => {
  const regions = parkMap()
  const parks = regions.flatMap((r) => r.parks)
  const count = (id: string) => parks.filter((p) => p.passport === id).length
  assert.deepEqual(
    passportRegions.map((r) => count(r.id)),
    [12, 15, 5, 1, 17, 5, 8, 2, 0],
  )
  assert.equal(
    regions[0].land.reduce((sum, group) => sum + group.paths.length, 0),
    49,
  )
  const states = passportRegions.flatMap((r) => r.states)
  assert.equal(new Set(states).size, states.length)
})

test('park dots stay apart and close to their true location', () => {
  for (const { parks } of parkMap())
    for (const [i, p] of parks.entries()) {
      assert.ok(Math.hypot(p.x - p.originX, p.y - p.originY) <= 14, p.name)
      for (const other of parks.slice(i + 1))
        assert.ok(
          Math.hypot(p.x - other.x, p.y - other.y) >= 14,
          p.name + ' / ' + other.name,
        )
    }
})

test('the American Samoa inset keeps its dot on a compact main island', () => {
  const samoa = parkMap().find((r) => r.name === 'American Samoa')!
  const points = samoa.land[0].paths[0]
    .slice(1, -1)
    .split(' ')
    .map((p) => p.split(',').map(Number))
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  assert.ok(Math.max(...xs) - Math.min(...xs) <= 90)
  const [{ x, y }] = samoa.parks
  assert.ok(x > Math.min(...xs) && x < Math.max(...xs))
  assert.ok(y > Math.min(...ys) && y < Math.max(...ys))
})

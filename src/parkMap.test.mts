import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parkMap } from './server/parkMap.ts'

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

import test from 'node:test'
import assert from 'node:assert/strict'
import { cached } from './server/cache.ts'
import { park } from './server/parks.ts'
import { parkSchema } from './schema.ts'
test('invalid place reference and duplicate IDs fail validation', () => {
  const p = park('hawaii-volcanoes')!
  p.activities[0].place = 'missing'
  assert.equal(parkSchema.safeParse(p).success, false)
  const other = park('guadalupe-mountains')!
  other.places.push(other.places[0])
  assert.equal(parkSchema.safeParse(other).success, false)
})
test('cache coalesces requests and preserves last success', async () => {
  let calls = 0
  const get = cached(async () => {
    if (calls++) throw Error()
    return 'ok'
  }, 0)
  await Promise.all([get('a'), get('a')])
  assert.equal(calls, 1)
  const stale = await get('a')
  assert.equal(stale.status, 'stale')
  assert.equal(stale.data, 'ok')
  assert.equal((await get('b')).status, 'unavailable')
})
test('a day cannot mix areas with no road between them', () => {
  const p = park('pinnacles')!
  p.trips[0].days = [['view', 'prewett']]
  assert.equal(parkSchema.safeParse(p).success, false)
  p.trips[0].halfDay = false
  p.trips[0].days = [['view'], ['prewett']]
  assert.equal(parkSchema.safeParse(p).success, true)
})

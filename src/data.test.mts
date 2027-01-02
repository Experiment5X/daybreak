import test, { mock } from 'node:test'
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
test('cache coalesces requests, preserves last success and logs failures', async (t) => {
  const log = t.mock.method(console, 'error', () => {})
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
  assert.equal(log.mock.callCount(), 2)
})
test('servers share one load per period and report when it happened', async () => {
  let calls = 0
  const store = new Map<string, Promise<{ data: number; checkedAt: number }>>()
  const server = () =>
    cached(
      async () => ++calls,
      900000,
      (load) => (id, period) => {
        const key = id + period
        if (!store.has(key)) store.set(key, load(id, period))
        return store.get(key)!
      },
    )
  mock.timers.enable({ apis: ['Date'], now: 900000 })
  const first = await server()('a')
  mock.timers.tick(899999)
  const late = server()
  assert.deepEqual(await late('a'), first)
  mock.timers.tick(1)
  assert.equal((await late('a')).data, 2)
  assert.equal(calls, 2)
  mock.timers.reset()
})
test('a day cannot mix areas with no road between them', () => {
  const p = park('pinnacles')!
  p.trips[0].days = [['view', 'prewett']]
  assert.equal(parkSchema.safeParse(p).success, false)
  p.trips[0].halfDay = false
  p.trips[0].days = [['view'], ['prewett']]
  assert.equal(parkSchema.safeParse(p).success, true)
})

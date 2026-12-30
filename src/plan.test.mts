import { test } from 'node:test'
import assert from 'node:assert/strict'
import { park } from './server/parks.ts'
import { schedule, dayInfo, restore, closed, duration } from './plan.ts'
const p = park('guadalupe-mountains')!
test('multi-stop days include travel back to the starting point', () => {
  const day = schedule(p, ['pinery', 'ranch'])
  assert.equal(day.back, day.stops[1].transfer)
  assert.ok(day.end > schedule(p, ['pinery']).end)
})
test('restore edited days but reject removed stops', () => {
  const data = { id: p.trips[0].id, days: [['smith']], date: '2026-12-30' }
  assert.deepEqual(restore(p, JSON.stringify(data))?.days, data.days)
  data.days = [['bad']]
  assert.equal(restore(p, JSON.stringify(data)), undefined)
})
test('matched closures and unrelated notices', () => {
  assert.equal(
    closed(p, 'peak', [
      { title: 'Guadalupe Peak closed today', category: 'Park Closure Notice' },
    ]),
    true,
  )
  assert.equal(
    closed(p, 'peak', [
      { title: 'Visitor center closed', category: 'Information' },
    ]),
    false,
  )
})
test('trip lengths and park-local daylight', () => {
  for (const guide of [p, park('hawaii-volcanoes')!, park('pinnacles')!]) {
    assert.equal(new Set(guide.trips.map(duration)).size, 5)
    const { sunset, sunrise } = dayInfo(guide, '2026-12-30', 1)
    assert.ok(sunrise > 300 && sunrise < 540 && sunset >= 960 && sunset <= 1200)
  }
})
test('only alerts about the park itself close every stop', () => {
  const guide = park('hawaii-volcanoes')!
  const shut = (title: string) =>
    guide.activities.every((a) =>
      closed(guide, a.id, [{ title, category: 'Park Closure' }]),
    )
  for (const title of [
    'Park Closed',
    'The entire park is temporarily closed',
    'Hawaii Volcanoes National Park is closed',
    'Park-wide closure',
  ])
    assert.ok(shut(title), title)
  for (const title of [
    'Muliwai a Pele Overlook Closed Until Repairs Are Complete',
    'Part of the park is closed',
    'Park Store closed',
  ])
    assert.ok(
      guide.activities.every(
        (a) => !closed(guide, a.id, [{ title, category: 'Park Closure' }]),
      ),
      title,
    )
})

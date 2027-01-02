import { test } from 'node:test'
import assert from 'node:assert/strict'
import { park } from './server/parks.ts'
import { parkSchema } from './schema.ts'
import {
  schedule,
  dayInfo,
  restore,
  closed,
  duration,
  inSeason,
} from './plan.ts'
const p = park('guadalupe-mountains')!
test('multi-stop days include travel back to the starting point', () => {
  const day = schedule(p, ['pinery', 'ranch'])
  assert.equal(day.back, day.stops[1].transfer)
  assert.ok(day.end > schedule(p, ['pinery']).end)
})
test('remote stops use published drive times both ways', () => {
  const dog = schedule(p, ['dog'])
  assert.equal(dog.stops[0].transfer, 130)
  assert.equal(dog.back, 120)
  assert.equal(dog.end, 480 + 130 + 75 + 120)
  const mixed = schedule(p, ['pinery', 'dunes'])
  assert.equal(mixed.stops[1].transfer, 70)
  assert.equal(mixed.back, 70)
  assert.equal(schedule(p, ['dunes', 'pinery']).back, 0)
  assert.equal(schedule(p, []).back, 0)
})
test('stops along one road skip the trip back to the visitor area', () => {
  const guide = park('guadalupe-mountains')!
  const [ranch, dunes] = ['ranch', 'dunes'].map((id) =>
    guide.activities.find((a) => a.id === id)!,
  )
  dunes.drive!.road = 'West'
  ranch.drive = { ...dunes.drive!, minutes: 20 }
  assert.equal(schedule(guide, ['ranch', 'dunes']).stops[1].transfer, 50)
  ranch.drive.road = 'East'
  assert.equal(schedule(guide, ['ranch', 'dunes']).stops[1].transfer, 90)
})
test('Dog Canyon cannot share a day with Pine Springs', () => {
  const guide = park('guadalupe-mountains')!
  guide.trips[0].days = [['pinery', 'dog']]
  assert.equal(parkSchema.safeParse(guide).success, false)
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
test('a full trail closure counts but a partial one does not', () => {
  const alert = (title: string) => [{ title, category: 'Park Closure' }]
  const peak = 'Guadalupe Peak Trail & Parking Lot '
  assert.equal(closed(p, 'peak', alert(peak + 'Full Closure')), true)
  assert.equal(closed(p, 'peak', alert(peak + 'Partial Closure')), false)
})
test('seasons include their last month and can span new year', () => {
  const at = (month: number) => new Date(Date.UTC(2027, month - 1, 15))
  const stop = (from: number, to: number) => ({
    ...p.activities[0],
    season: { from, to, note: 'Snow' },
  })
  assert.ok(inSeason(stop(6, 10), at(10)) && !inSeason(stop(6, 10), at(11)))
  assert.ok(inSeason(stop(11, 3), at(1)) && !inSeason(stop(11, 3), at(4)))
  assert.ok(inSeason(p.activities[0], at(1)))
})
test('trip lengths and park-local daylight', () => {
  for (const guide of [
    p,
    park('hawaii-volcanoes')!,
    park('pinnacles')!,
    park('death-valley')!,
    park('yosemite')!,
    park('sequoia-kings-canyon')!,
    park('redwood')!,
    park('joshua-tree')!,
    park('saguaro')!,
    park('acadia')!,
    park('white-sands')!,
    park('carlsbad-caverns')!,
    park('indiana-dunes')!,
    park('haleakala')!,
  ]) {
    assert.equal(new Set(guide.trips.map(duration)).size, 5)
    const { sunset, sunrise } = dayInfo(guide, '2026-12-30', 1)
    assert.ok(sunrise > 300 && sunrise < 540 && sunset >= 945 && sunset <= 1200)
  }
})
test('a sun that sets after midnight still sets after it rises', () => {
  const { sunrise, sunset } = dayInfo(park('denali')!, '2027-06-20', 0)
  assert.ok(sunset > 1440 && sunset > sunrise)
})
test('days when the sun never sets are light and never rises are dark', () => {
  const guide = park('gates-of-the-arctic')!
  const june = dayInfo(guide, '2027-06-20', 0)
  assert.ok(june.sunrise < 0 && june.sunset > 1440)
  const december = dayInfo(guide, '2027-12-20', 0)
  assert.ok(december.sunrise > 1440 && december.sunset < 0)
})
test('closures match names with or without accents', () => {
  const guide = park('haleakala')!
  for (const name of ['Haleakala', 'Haleakalā'])
    assert.ok(
      closed(guide, guide.activities[0].id, [
        { title: name + ' National Park is closed', category: 'Park Closure' },
      ]),
      name,
    )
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
    'Hawaii Volcanoes National Park will temporarily close on December 30 at 8 am',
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

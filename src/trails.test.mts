import assert from 'node:assert/strict'
import test from 'node:test'
import { join, label, simplify, trail } from './trails.mts'

test('only named public trails are kept', () => {
  assert(trail({ highway: 'path', name: 'Rim Trail' }))
  assert(!trail({ highway: 'path' }))
  assert(!trail({ highway: 'path', name: 'X', access: 'private' }))
  assert(trail({ highway: 'path', name: 'X', access: 'no', foot: 'yes' }))
  assert(!trail({ highway: 'path', name: 'X', informal: 'yes' }))
  assert(!trail({ highway: 'track', name: 'Mine Road' }))
  assert(trail({ highway: 'track', name: 'Old Road', motor_vehicle: 'no' }))
})

test('climbing approaches are dropped and bare numbers explained', () => {
  assert.equal(label('Hemingway West Approach'), '')
  assert.equal(label('Trail'), '')
  assert.equal(label('4 & 7'), 'Trail 4 & 7')
  assert.equal(label('Kurt Diederichs Climb'), 'Kurt Diederichs Climb')
})

test('pieces of a trail join whichever way they were drawn', () => {
  const joined = join([
    [
      [0, 0],
      [1, 0],
    ],
    [
      [2, 0],
      [1, 0],
    ],
    [
      [2, 0],
      [3, 0],
    ],
    [
      [9, 9],
      [8, 8],
    ],
  ])
  assert.deepEqual(joined.map((l) => l.length).sort(), [2, 4])
})

test('simplifying keeps bends and closed loops', () => {
  assert.deepEqual(
    simplify([
      [0, 0],
      [1, 0.00001],
      [2, 0],
    ]),
    [
      [0, 0],
      [2, 0],
    ],
  )
  assert.equal(
    simplify([
      [0, 0],
      [1, 1],
      [2, 0],
    ]).length,
    3,
  )
  assert.equal(
    simplify([
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
    ]).length,
    4,
  )
})

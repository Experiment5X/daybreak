import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clip, rough, unpaved, visitorRoad } from './roads.mts'
const square = (a: number, b: number): [number, number][] => [
  [a, a],
  [b, a],
  [b, b],
  [a, b],
  [a, a],
]
test('roads are cut at the boundary and around holes', () => {
  const rings = [square(0, 10), square(4, 6)]
  const pieces = clip(
    [
      [-5, 5],
      [15, 5],
    ],
    rings,
  )
  assert.deepEqual(
    pieces.map((l) => l.map(([x]) => Math.round(x))),
    [
      [0, 4],
      [6, 10],
    ],
  )
  assert.deepEqual(
    clip(
      [
        [-5, 20],
        [15, 20],
      ],
      rings,
    ),
    [],
  )
})
test('closed, private and unpaved track roads are left out', () => {
  assert.ok(visitorRoad({ highway: 'tertiary' }))
  assert.ok(visitorRoad({ highway: 'service' }))
  assert.ok(!visitorRoad({ highway: 'tertiary', access: 'no' }))
  assert.ok(!visitorRoad({ highway: 'service', motor_vehicle: 'private' }))
  assert.ok(!visitorRoad({ highway: 'track' }))
})
test('only roads tagged with a loose surface count as unpaved', () => {
  assert.ok(unpaved({ surface: 'gravel' }))
  assert.ok(!unpaved({ surface: 'asphalt' }))
  assert.ok(!unpaved({}))
})
test('very rough roads are left out', () => {
  assert.ok(rough({ smoothness: 'very_bad' }))
  assert.ok(rough({ tracktype: 'grade3' }))
  assert.ok(!rough({ smoothness: 'bad', tracktype: 'grade2' }))
  assert.ok(!rough({}))
})

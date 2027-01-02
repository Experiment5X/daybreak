import { test } from 'node:test'
import assert from 'node:assert/strict'
import { locator } from './locator.mts'

for (const [state, x, y] of [
  [48, -104.86, 31.93],
  [2, -151, 63],
  [15, -155.3, 19.4],
  [60, -170.7, -14.3],
  [78, -64.7, 18.33],
]) {
  test('Locator region ' + state, () => {
    const svg = locator(state, x, y)
    assert.match(svg, /fill="#519883" d="M/)
    assert.doesNotMatch(svg, /NaN|Infinity/)
    assert.equal(svg.match(/<circle/g)?.length, 1)
    if (state === 15) assert.equal(svg.match(/M/g)?.length, 8)
  })
}

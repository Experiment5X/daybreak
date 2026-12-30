import { test } from 'node:test'
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { icon, type Drawings } from './shapes.mts'
test('icon files match their drawings', async () => {
  const sources = globSync('content/parks/*/icons.mts')
  assert.ok(sources.length)
  for (const source of sources) {
    const { default: drawings }: { default: Drawings } = await import(
      '../' + source
    )
    for (const [name, drawing] of Object.entries(drawings))
      assert.equal(
        readFileSync(
          source
            .replace('content', 'public')
            .replace('icons.mts', name + '.svg'),
          'utf8',
        ),
        icon(drawing),
        source + ' ' + name,
      )
  }
})

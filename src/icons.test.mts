import { test } from 'node:test'
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { iconPath } from './iconPath.ts'
import { park, slugs } from './server/parks.ts'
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
test('every landmark has its own icon', () => {
  const owners = new Map<string, string>()
  for (const slug of slugs)
    for (const place of park(slug)!.places) {
      if (place.icon === 'visitor-center') continue
      const name = slug + ' ' + place.id
      const svg = readFileSync('public' + iconPath(slug, place.icon), 'utf8')
      assert.equal(owners.get(svg), undefined, name + ' repeats an icon')
      owners.set(svg, name)
    }
})

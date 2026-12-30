import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { park } from './server/parks.ts'
import { icon, type Drawings } from './shapes.mts'
const slug = process.argv[2]
if (!/^[a-z][a-z0-9-]*$/.test(slug ?? ''))
  throw Error('Usage: npm run icons -- yosemite')
const { default: drawings }: { default: Drawings } = await import(
  `../content/parks/${slug}/icons.mts`
)
const wanted = new Set(
  park(slug)!
    .places.map((p) => p.icon)
    .filter((name) => name !== 'visitor-center'),
)
const missing = [...wanted].filter((name) => !(name in drawings))
const unused = Object.keys(drawings).filter((name) => !wanted.has(name))
if (missing.length || unused.length)
  throw Error(`Missing: ${missing.join(', ')}. Unused: ${unused.join(', ')}.`)
for (const [name, drawing] of Object.entries(drawings))
  writeFileSync(`public/parks/${slug}/${name}.svg`, icon(drawing))
// Large to check the drawing, small to check it reads at map size.
const cells = Object.entries(drawings).map(
  ([name, drawing]) =>
    `<figure>${icon(drawing)}<small>${icon(drawing)}</small><br>${name}</figure>`,
)
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
})
const page = await browser.newPage({ viewport: { width: 1200, height: 300 } })
await page.setContent(
  `<style>body{background:#fef5dc;font:14px sans-serif}figure{display:inline-block;margin:8px;width:270px}svg{width:200px}small svg{width:44px}</style>${cells.join('')}`,
)
mkdirSync('drafts', { recursive: true })
const preview = `drafts/icons-${slug}.png`
await page.screenshot({ path: preview, fullPage: true })
await browser.close()
console.log(cells.length, 'icons. Check', preview)

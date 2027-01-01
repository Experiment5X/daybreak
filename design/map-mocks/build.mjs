// Inlines page.html, its scripts and the park art into index.html, so the mocks
// open anywhere, including previews that block other files. Run from the repo root:
//   node design/map-mocks/build.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { middles } from './panorama.mjs'

const dir = 'design/map-mocks/'
const read = (name) => readFileSync(dir + name, 'utf8')
const uri = (bytes) => 'data:image/webp;base64,' + bytes.toString('base64')
const art = async (slug, width) =>
  uri(
    await sharp(`public/parks/${slug}/hero.webp`)
      .resize(width)
      .webp({ quality: 55 })
      .toBuffer(),
  )

const js = read('mocks.js').replace('__PANORAMA__', () =>
  JSON.stringify(middles),
)
const images = { panorama: uri(readFileSync('public/panorama.webp')) }
await Promise.all(
  readdirSync('public/parks').map(async (slug) => {
    if (slug.startsWith('.')) return
    images[slug] = await art(slug, 560)
    // The illustrated map stretches these across whole regions.
    if (js.includes(`art: '${slug}'`) || slug === 'denali')
      images['wide/' + slug] = await art(slug, 1300)
  }),
)
const parts = {
  'images.js': `const IMAGES=${JSON.stringify(images)}\n`,
  'data.js': read('data.js'),
  'mocks.js': js,
}
const html = read('page.html')
  .replace(
    '<link rel="stylesheet" href="mocks.css">',
    () => `<style>\n${read('mocks.css')}</style>`,
  )
  .replace(
    /<script src="(.+?)"><\/script>/g,
    (_, name) => `<script>\n${parts[name]}</script>`,
  )
writeFileSync(dir + 'index.html', html)
console.log((html.length / 1e6).toFixed(1), 'MB')

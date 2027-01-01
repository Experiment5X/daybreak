// Joins six park banners into the home page's public/panorama.webp, west to east. Run from the repo root.
// Each join follows the path where the two scenes differ least, so hills meet hills.
import sharp from 'sharp'

const H = 724
const OVERLAP = 160
const FEATHER = 7
// Open sky at the top takes a wide, soft blend; the land below needs a crisp one.
const SKY = 260
// Park, left edge of the crop, crop width.
const scenes = [
  ['mount-rainier', 860, 700],
  ['yosemite', 180, 640],
  ['grand-canyon', 1400, 600],
  ['yellowstone', 870, 560],
  ['great-smoky-mountains', 900, 560],
  ['acadia', 1470, 702],
]
const W = scenes.reduce((sum, s) => sum + s[2], 0) - OVERLAP * (scenes.length - 1)
const out = Buffer.alloc(W * H * 3)
let left = 0
export const middles = []

for (const [i, [slug, x, width]] of scenes.entries()) {
  const art = await sharp(`public/parks/${slug}/hero.webp`)
    .extract({ left: x, top: 0, width, height: H })
    .removeAlpha()
    .raw()
    .toBuffer()
  const seam = i ? findSeam(art, width, left) : new Array(H).fill(-FEATHER)
  for (let y = 0; y < H; y++) {
    const room = Math.min(seam[y], OVERLAP - seam[y])
    const soft = Math.max(FEATHER, room * Math.max(0, 1 - y / SKY))
    for (let col = 0; col < width; col++) {
      const mix = Math.max(0, Math.min(1, (col - seam[y] + soft) / (2 * soft)))
      for (let c = 0; c < 3; c++) {
        const to = (y * W + left + col) * 3 + c
        out[to] = out[to] * (1 - mix) + art[(y * width + col) * 3 + c] * mix
      }
    }
  }
  middles.push([slug, +(((left + width / 2) / W) * 100).toFixed(1)])
  left += width - OVERLAP
}

function findSeam(art, width, left) {
  const cost = []
  for (let y = 0; y < H; y++) {
    cost.push(new Float64Array(OVERLAP).fill(Infinity))
    for (let col = FEATHER; col < OVERLAP - FEATHER; col++) {
      let diff = 0
      for (let c = 0; c < 3; c++)
        diff += Math.abs(out[(y * W + left + col) * 3 + c] - art[(y * width + col) * 3 + c])
      const above = y ? Math.min(...cost[y - 1].slice(Math.max(0, col - 2), col + 3)) : 0
      cost[y][col] = diff + above
    }
  }
  const seam = []
  let col = cost[H - 1].indexOf(Math.min(...cost[H - 1]))
  for (let y = H - 1; y >= 0; y--) {
    seam[y] = col
    if (!y) break
    const from = Math.max(0, col - 2)
    const near = cost[y - 1].slice(from, col + 3)
    col = from + near.indexOf(Math.min(...near))
  }
  return seam
}

await sharp(out, { raw: { width: W, height: H, channels: 3 } })
  .webp({ quality: 74 })
  .toFile('public/panorama.webp')

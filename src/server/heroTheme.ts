import sharp from 'sharp'

const TOP_FRACTION = 0.1
const MAX_CHANNEL = 255
// The WCAG relative luminance formula.
const LINEAR_LIMIT = 0.04045
const LINEAR_DIVISOR = 12.92
const GAMMA_OFFSET = 0.055
const GAMMA = 2.4
const RED_WEIGHT = 0.2126
const GREEN_WEIGHT = 0.7152
const BLUE_WEIGHT = 0.0722
// Above this, black text has more contrast than white.
const LIGHT_LUMINANCE = 0.179

// Park pages are prerendered, so the navigation colors are available in the
// initial HTML and automatically follow changes to the illustration.
export async function heroTheme(slug: string) {
  const file = process.cwd() + '/public/parks/' + slug + '/hero.webp'
  const { width, height } = await sharp(file).metadata()
  const [r, g, b] = await sharp(file)
    .extract({
      left: 0,
      top: 0,
      width,
      height: Math.max(1, Math.round(height * TOP_FRACTION)),
    })
    .resize(1, 1)
    .toColourspace('srgb')
    .removeAlpha()
    .raw()
    .toBuffer()
  const linear = (value: number) => {
    const channel = value / MAX_CHANNEL
    return channel <= LINEAR_LIMIT
      ? channel / LINEAR_DIVISOR
      : ((channel + GAMMA_OFFSET) / (1 + GAMMA_OFFSET)) ** GAMMA
  }
  const luminance =
    RED_WEIGHT * linear(r) + GREEN_WEIGHT * linear(g) + BLUE_WEIGHT * linear(b)
  return {
    backgroundColor: `rgb(${r}, ${g}, ${b})`,
    color: luminance > LIGHT_LUMINANCE ? '#000' : '#fff',
  }
}

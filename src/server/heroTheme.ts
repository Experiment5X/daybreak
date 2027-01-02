import sharp from 'sharp'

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
      height: Math.max(1, Math.round(height * 0.1)),
    })
    .resize(1, 1)
    .toColourspace('srgb')
    .removeAlpha()
    .raw()
    .toBuffer()
  const linear = (value: number) => {
    const channel = value / 255
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  }
  const luminance = 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
  return {
    backgroundColor: `rgb(${r}, ${g}, ${b})`,
    color: luminance > 0.179 ? '#000' : '#fff',
  }
}

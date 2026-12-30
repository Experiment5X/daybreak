// Shared shapes for landmark icons, drawn on a 100 x 62 canvas with the ground near y = 55.
export const ink = '#193d36'
export const cream = '#fef5dc'
export const water = '#5fb0b5'
export const rock = '#d9c7a5'
export const shade = '#a79a86'
export const bark = '#c56d41'
export const paleBark = '#dc9058'
export const wood = '#7a4b34'
export const sand = '#e3b877'
export const meadow = '#72a17b'
export const leaf = '#397b58'
export const cactus = '#5f9a5b'

export type Drawings = Record<string, string>

// Path text with every number rounded, so files stay small and stable.
export function d(parts: TemplateStringsArray, ...values: number[]) {
  return parts.reduce((s, part, i) => s + +values[i - 1].toFixed(1) + part)
}
export function fill(color: string, path: string, outline?: string) {
  return `<path fill="${color}"${outline ? ` stroke="${outline}"` : ''} d="${path}"/>`
}
export function line(path: string, color?: string, width?: number) {
  return `<path${color ? ` stroke="${color}"` : ''}${width ? ` stroke-width="${+width.toFixed(1)}"` : ''} d="${path}"/>`
}
export const ground = fill(
  meadow,
  'M3 54Q13 41 26 49Q38 43 49 52Q65 43 71 49Q90 37 97 54Z',
)
// x is the center and y the base of every plant.
export function pine(x: number, y: number, h: number, color = leaf) {
  const w = h * 0.3
  return fill(
    color,
    d`M${x} ${y - h}L${x + w * 0.6} ${y - h * 0.6}H${x + w * 0.3}L${x + w} ${y - h * 0.15}H${x - w}L${x - w * 0.3} ${y - h * 0.6}H${x - w * 0.6}ZM${x} ${y - h * 0.15}V${y}`,
  )
}
export function trunk(
  x: number,
  y: number,
  w: number,
  h: number,
  color = bark,
) {
  return (
    fill(
      color,
      d`M${x - w} ${y}Q${x - w / 2} ${y - 7} ${x - w / 2} ${y - h}H${x + w / 2}Q${x + w / 2} ${y - 7} ${x + w} ${y}Z`,
    ) + line(d`M${x - w * 0.12} ${y - h + 3}V${y - 4}`)
  )
}
export function crown(
  x: number,
  y: number,
  w: number,
  h: number,
  color = leaf,
) {
  return fill(
    color,
    d`M${x - w} ${y}Q${x - w * 1.1} ${y - h * 0.6} ${x - w * 0.4} ${y - h * 0.7}Q${x} ${y - h * 1.3} ${x + w * 0.4} ${y - h * 0.7}Q${x + w * 1.1} ${y - h * 0.6} ${x + w} ${y}Z`,
  )
}
export function fern(x: number, y: number, s = 1) {
  return line(
    d`M${x} ${y}Q${x - 8 * s} ${y - 14 * s} ${x - 18 * s} ${y - 13 * s}M${x} ${y}Q${x} ${y - 16 * s} ${x + 2 * s} ${y - 21 * s}M${x} ${y}Q${x + 8 * s} ${y - 13 * s} ${x + 18 * s} ${y - 12 * s}` +
      d`M${x - 5 * s} ${y - 8 * s}L${x - 9 * s} ${y - 5 * s}M${x - 10 * s} ${y - 12 * s}L${x - 13 * s} ${y - 8 * s}M${x + 5 * s} ${y - 8 * s}L${x + 9 * s} ${y - 4 * s}M${x + 10 * s} ${y - 11 * s}L${x + 13 * s} ${y - 7 * s}M${x} ${y - 10 * s}L${x - 4 * s} ${y - 14 * s}M${x} ${y - 10 * s}L${x + 5 * s} ${y - 14 * s}`,
    leaf,
  )
}
export function palm(x: number, y: number, h: number) {
  const top = y - h
  return (
    line(d`M${x} ${y}V${top}`, wood, 5) +
    fill(
      leaf,
      d`M${x} ${top}Q${x - 14} ${top - 8} ${x - 15} ${top + 5} ${x - 8} ${top} ${x} ${top} ${x + 8} ${top} ${x + 15} ${top + 5} ${x + 14} ${top - 8} ${x} ${top}ZM${x} ${top}Q${x - 6} ${top - 13} ${x} ${top - 13} ${x + 6} ${top - 13} ${x} ${top}Z`,
    )
  )
}
export function saguaro(
  x: number,
  y: number,
  h: number,
  left = true,
  right = true,
) {
  const w = h * 0.085
  let arms = ''
  if (left)
    arms += d`M${x - w} ${y - h * 0.42}H${x - w * 2.2}Q${x - w * 3} ${y - h * 0.42} ${x - w * 3} ${y - h * 0.5}V${y - h * 0.72}`
  if (right)
    arms += d`M${x + w} ${y - h * 0.52}H${x + w * 2.2}Q${x + w * 3} ${y - h * 0.52} ${x + w * 3} ${y - h * 0.6}V${y - h * 0.82}`
  const body = arms + d`M${x} ${y}V${y - h + w}`
  return line(body, ink, w * 2 + 4) + line(body, cactus, w * 2 - 0.6)
}
export function joshua(x: number, y: number, h: number) {
  const tips = [
    [-0.32, -0.72],
    [-0.08, -0.95],
    [0.2, -0.86],
    [0.38, -0.6],
  ].map(([a, b]) => [x + a * h, y + b * h])
  const spikes = [
    [-1, -0.3],
    [-0.7, -0.9],
    [0, -1.1],
    [0.7, -0.9],
    [1, -0.3],
  ]
  return (
    line(
      d`M${x} ${y}V${y - h * 0.4}` +
        tips.map(([a, b]) => d`M${x} ${y - h * 0.4}L${a} ${b}`).join(''),
      wood,
      4,
    ) +
    line(
      tips
        .flatMap(([a, b]) =>
          spikes.map(([i, j]) => d`M${a} ${b}l${i * h * 0.13} ${j * h * 0.13}`),
        )
        .join(''),
      leaf,
      3,
    )
  )
}
export function icon(drawing: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 100 62" fill="none" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4">${drawing}</svg>\n`
}

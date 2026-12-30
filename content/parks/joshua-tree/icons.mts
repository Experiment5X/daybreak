import {
  cream,
  crown,
  fill,
  ink,
  joshua,
  leaf,
  line,
  meadow,
  palm,
  sand,
  shade,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
function branch(path: string) {
  return line(path, ink, 11) + line(path, '#e6cf86', 7)
}
export default {
  hidden:
    fill(sand, 'M4 50Q2 30 18 28 32 28 32 44ZM68 44Q68 26 84 26 98 30 96 50Z') +
    fill(
      '#d69a5c',
      'M20 34Q18 14 34 14 48 16 46 36ZM54 36Q52 14 68 14 82 16 80 34Z',
    ) +
    fill(meadow, 'M3 55Q50 38 97 55Z') +
    joshua(50, 54, 30),
  ryan:
    fill('#b97f63', 'M3 54L24 32 36 36 54 10 70 28 78 25 97 54Z') +
    fill('#7f5147', 'M54 10L70 28 78 25 97 54H64L60 34Z') +
    line('M22 50L34 44 30 38 44 32 42 24 52 18') +
    joshua(14, 55, 22),
  keys:
    fill('#b97f63', 'M3 34L22 20 36 27 54 14 70 26 84 20 97 32V44H3Z') +
    fill(sand, 'M3 42Q50 34 97 42V48H3Z') +
    fill('#d69a5c', 'M3 55V46Q50 40 97 48V55Z') +
    line('M20 50V38M40 48V36M60 49V37M80 51V39M14 42H86'),
  skull:
    fill(sand, 'M18 50Q10 14 48 10 86 12 84 38 84 44 74 46L72 54H38L34 50Z') +
    fill(
      ink,
      'M34 32Q34 24 43 24 50 26 48 36 40 42 34 32ZM60 34Q60 26 68 26 75 28 73 36 66 42 60 34Z',
    ) +
    line('M54 40L51 46H57M44 54V49M54 54V50M64 54V49'),
  barker:
    fill(sand, 'M3 44Q4 20 22 18 38 20 36 40ZM64 40Q62 16 80 16 96 20 97 44Z') +
    fill(water, 'M3 42H97V55H3Z') +
    fill(shade, 'M30 34H70V44H30Z') +
    line('M30 39H70M44 34V39M58 34V39M50 39V44') +
    line('M14 49H30M60 50H80', cream),
  caprock:
    fill(sand, 'M12 54Q14 30 46 28 80 28 88 54Z') +
    fill('#d69a5c', 'M34 26Q34 8 58 10 74 14 70 27Z') +
    line('M42 20H56M30 40Q44 34 58 38') +
    joshua(12, 55, 22),
  split:
    fill(sand, 'M10 54Q6 16 44 10L50 26 45 38 49 54Z') +
    fill('#d69a5c', 'M54 54L51 38 57 26 52 10Q92 14 90 54Z') +
    line('M20 34Q28 28 36 30M66 30Q76 32 80 40') +
    line('M3 55H97'),
  arch:
    fill(
      sand,
      'M4 54Q4 24 30 16 60 6 84 22 96 32 95 54H76Q78 34 56 32 36 32 34 54Z',
    ) +
    line('M16 36Q24 26 36 24M66 22Q80 28 84 40') +
    fill(meadow, 'M34 55Q54 46 76 55Z'),
  cholla:
    branch('M26 54V34M26 40L15 28M26 36L36 22') +
    branch('M70 54V28M70 38L56 26M70 32L84 18') +
    line(
      'M10 22L20 20M31 16L41 18M50 20L60 20M80 12L90 14M64 24L76 24M18 38L34 34M62 46L78 44',
    ) +
    line('M3 55H97'),
  oasis:
    fill(sand, 'M3 55V22L18 12 34 26 40 44ZM97 55V18L82 10 66 24 60 44Z') +
    palm(38, 54, 30) +
    palm(60, 54, 36) +
    fill(meadow, 'M22 55Q50 44 78 55Z'),
  mine:
    fill('#b97f63', 'M3 55L26 36 60 30 97 48V55Z') +
    line(
      'M30 50V14H62V50M30 26H62M30 14L62 38M62 14L30 38M24 14H70M46 14V7',
      wood,
      3.5,
    ) +
    fill(shade, 'M66 52V38H84V52Z') +
    line('M72 38V52M78 38V52'),
  cottonwood:
    fill(sand, 'M3 55V40Q50 30 97 40V55Z') +
    line('M34 52V28M34 38L24 28M34 36L44 26', wood, 4.5) +
    crown(34, 32, 22, 20, meadow) +
    line('M74 52V26', wood, 5) +
    fill(
      leaf,
      'M74 26Q60 18 59 31 67 25 74 26 81 25 89 31 88 18 74 26ZM74 26Q68 12 74 11 80 12 74 26Z',
    ) +
    fill(water, 'M42 55Q54 46 66 55Z'),
} satisfies Drawings

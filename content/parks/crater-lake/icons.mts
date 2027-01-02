import {
  cream,
  fill,
  land,
  leaf,
  line,
  pine,
  rock,
  shade,
  stone,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'crater-lake':
    fill(stone, 'M3 40L14 20 26 26 38 16 54 24 68 14 82 24 97 40V50H3Z') +
    fill('#2f6fa8', 'M8 42Q50 28 92 42 86 55 50 55T8 42Z') +
    fill(leaf, 'M26 42L38 28 52 42Q38 46 26 42Z'),
  'phantom-ship-overlook':
    fill('#2f6fa8', 'M3 38H97V55H3Z') +
    fill(
      stone,
      'M20 46L24 30 30 34 34 14 40 28 46 8 52 26 58 12 63 30 70 24 82 46Z',
    ) +
    line('M34 46V34M46 46V26M58 46V30') +
    line('M24 52H76', cream),
  pinnacles:
    fill(
      rock,
      'M6 54L14 26 22 54ZM18 54L30 12 42 54ZM40 54L52 20 62 54ZM56 54L70 8 82 54ZM78 54L87 28 95 54Z',
    ) +
    line('M26 32L34 34M66 30L74 32M49 36L56 38') +
    line('M3 54H97'),
  'sinnott-memorial-overlook':
    fill('#2f6fa8', 'M3 30Q50 24 97 30V55H3Z') +
    fill(stone, 'M3 55V44L24 36H78L90 46 97 55Z') +
    fill(shade, 'M26 40V24H74V40Z') +
    fill(wood, 'M20 26L28 16H72L80 26Z') +
    line('M38 40V26M50 40V26M62 40V26'),
  'pumice-desert':
    fill(stone, 'M3 34L30 24 44 14 56 24 97 34Z') +
    fill('#e6ddc8', 'M3 55V32H97V55Z') +
    pine(20, 36, 12) +
    pine(82, 36, 14) +
    line(
      'M14 46L18 43 22 46M48 42L52 39 56 42M72 49L76 46 80 49M38 51L42 48 46 51',
      leaf,
    ),
  'castle-crest-wildflower-trail':
    land(42) +
    line('M22 52V28M50 52V20M78 52V28', leaf, 3.5) +
    fill('#d9679a', 'M22 32L12 24 16 14 22 20 28 14 32 24Z') +
    fill('#e9c34f', 'M50 26L38 16 44 6 50 12 56 6 62 16Z') +
    fill('#7d6bb0', 'M78 32L68 24 72 14 78 20 84 14 88 24Z') +
    line('M50 44Q40 42 38 34M22 46Q30 44 32 38M78 46Q70 44 68 38', leaf, 3.5),
} satisfies Drawings

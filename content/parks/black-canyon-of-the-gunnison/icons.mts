import {
  cream,
  deep,
  fill,
  leaf,
  line,
  rock,
  shade,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'gunnison-point-overlook':
    fill(
      shade,
      'M3 52V16L18 12 30 18 36 34 44 52ZM97 52V12L80 10 68 20 62 36 54 52Z',
    ) +
    fill('#5d625f', 'M3 52V34L20 30 30 42 36 52ZM97 52V32L78 32 68 42 62 52Z') +
    line('M49 24V54', water, 6) +
    line('M10 12V4M22 14V6M8 7H26', wood, 3),
  'chasm-view-overlook':
    fill(
      '#5d625f',
      'M3 54V10H32L36 22 40 34 46 54ZM97 54V10H64L60 24 58 36 54 54Z',
    ) +
    fill(deep, 'M44 54L48 42H52L56 54Z') +
    line('M12 18V46M24 16V48M76 16V48M88 18V46', rock) +
    line('M34 16H38M60 16H64'),
  'painted-wall-overlook':
    fill('#5d625f', 'M5 54V14L20 8 40 12 62 6 84 10 95 16V54Z') +
    line(
      'M8 24L30 18 46 32 70 22 92 30M10 44L26 32 44 46 66 36 90 46M30 18L26 32M70 22L66 36',
      cream,
      4,
    ),
  'pulpit-rock-overlook':
    fill(shade, 'M3 54V28L14 24 26 32 34 54ZM97 54V20L84 18 72 30 68 54Z') +
    fill('#747a76', 'M38 54L42 28 36 20 40 12H62L66 20 58 28 64 54Z') +
    line('M44 36L56 40M42 46L58 48M42 20H60'),
  'sunset-view-overlook-at-black-canyon':
    fill('#e59a6c', 'M3 34Q30 10 50 22T97 16V36H3Z') +
    fill('#f3c66b', 'M3 36V30Q50 20 97 30V36Z') +
    fill('#5d625f', 'M3 54V34H30L40 44 46 54ZM97 54V32H72L60 42 54 54Z') +
    line('M50 38V54', water, 5),
  'tomichi-overlook':
    fill('#747a76', 'M3 54V22L24 16 48 24 58 40 70 54Z') +
    fill(shade, 'M97 54V30L84 26 76 36 70 54Z') +
    line('M12 30L40 34M14 42L50 46', cream, 3) +
    fill(wood, 'M20 24V10H24V24Z') +
    fill(leaf, 'M10 14Q12 2 24 4 38 4 36 14 24 18 10 14Z'),
} satisfies Drawings

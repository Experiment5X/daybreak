import {
  fill,
  ice,
  land,
  leaf,
  line,
  pine,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'christine-falls':
    fill(leaf, 'M3 54V8H97V54Z') +
    fill(snow, 'M44 54L46 20H56L60 54Z') +
    fill(
      stone,
      'M6 12H94V22H84Q78 50 82 54H74Q70 24 50 24 30 24 26 54H18Q22 50 16 22H6Z',
    ) +
    line('M6 17H94'),
  'narada-falls':
    fill(stone, 'M3 54V16L22 10H78L97 16V54Z') +
    fill(snow, 'M26 12H60L66 26 84 50H30L34 30Z') +
    line('M36 16L42 46M48 16L56 46M56 16L68 46', ice, 4) +
    pine(12, 54, 32) +
    line('M34 54H90', water, 5),
  longmire:
    fill(snow, 'M8 34L34 10 50 5 66 12 92 34Z') +
    line('M36 14L32 26M54 8L58 24M68 18L72 28', stone, 3) +
    land(46) +
    fill(wood, 'M26 52V36H74V52Z') +
    fill(leaf, 'M18 38L34 24H66L82 38Z') +
    fill(stone, 'M40 52V40H60V52Z') +
    pine(10, 53, 30) +
    pine(90, 53, 28),
  'inspiration-point':
    fill(snow, 'M14 42L40 12 52 6 64 12 90 42Z') +
    fill(stone, 'M14 42L34 20 40 34 50 24 58 36 68 20 90 42Z') +
    fill(leaf, 'M3 46Q30 34 50 42T97 40V55H3Z') +
    line('M4 52H96', shade, 6) +
    line('M14 48V54M32 48V54M50 48V54M68 48V54M86 48V54'),
  'box-canyon':
    fill(
      '#5d625f',
      'M3 54V12H40L36 24 44 36 38 54ZM97 54V12H58L54 24 62 36 54 54Z',
    ) +
    fill(water, 'M38 54L45 40H57L54 54Z') +
    fill(shade, 'M14 16H86V24H14Z') +
    line('M20 16V9H80V16M40 9V16M60 9V16') +
    line('M10 34H26M74 34H90M10 44H24M76 44H90'),
} satisfies Drawings

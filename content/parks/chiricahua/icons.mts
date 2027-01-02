import {
  bark,
  brick,
  broadleaf,
  cactus,
  cream,
  fill,
  haze,
  ink,
  land,
  line,
  pine,
  sand,
  shade,
  snow,
  stone,
  water,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'massai-point-overlook':
    fill(haze, 'M3 30L22 18 40 24 62 12 97 26V34H3Z') +
    fill(
      bark,
      'M3 54V36L8 28 12 36 16 30 21 38 26 30 31 40 37 32 42 42 48 34 53 42 59 32 64 40 70 30 75 38 81 28 86 36 92 28 97 36V54Z',
    ) +
    line('M14 46V52M32 48V52M50 48V52M68 46V52M86 46V52'),
  'massai-point-nature-trail':
    land(48, sand) +
    fill(shade, 'M36 52L44 36H56L62 52Z') +
    fill(bark, 'M28 34Q24 12 48 8 74 10 72 32 62 38 50 36 36 40 28 34Z') +
    line('M34 24Q50 18 66 24') +
    pine(88, 52, 22) +
    pine(12, 52, 18),
  'echo-canyon-grottoes':
    fill(
      bark,
      'M4 54V16Q8 8 18 12L26 54ZM74 54L80 10Q92 6 96 16V54ZM20 18Q36 2 52 12 66 2 82 14L76 26Q60 20 50 26 36 20 24 28Z',
    ) +
    fill(shade, 'M34 54V34Q40 26 46 34V54ZM54 54V34Q60 26 66 34V54Z') +
    line('M8 30H20M80 30H93'),
  'silver-spur-meadow-trail':
    land(44) +
    fill(cream, 'M26 50V26H74V50Z') +
    fill(brick, 'M18 28L32 14H68L82 28Z') +
    fill(ink, 'M46 50V36H54V50ZM32 42V34H40V42ZM60 42V34H68V42Z') +
    line('M8 53L10 42M15 53V40M88 53L86 42M94 53V40', sand, 3.5),
  'bonita-creek-loop':
    land(38) +
    fill(water, 'M30 55Q58 48 42 42 38 37 50 34H56Q48 38 58 42 78 48 62 55Z') +
    broadleaf(20, 50, 40, cactus) +
    broadleaf(82, 50, 36) +
    fill(stone, 'M34 53L38 47 46 48 48 53ZM60 45L66 41 72 46Z'),
  'sugarloaf-mountain-trail':
    fill(bark, 'M3 54L24 34 38 18 48 12H60L72 22 82 38 97 54Z') +
    fill(snow, 'M46 14V6H62V14ZM44 6H64') +
    line('M20 48L50 42 34 34 62 28 52 20', cream, 3),
} satisfies Drawings

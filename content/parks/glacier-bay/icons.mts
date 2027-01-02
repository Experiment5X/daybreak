import {
  bark,
  deep,
  fill,
  ice,
  ink,
  land,
  leaf,
  line,
  meadow,
  pine,
  redrock,
  sand,
  sea,
  snow,
  stone,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'bartlett-cove':
    fill(leaf, 'M3 38V20L10 12 16 20 24 10 32 20 40 12 48 24 56 38Z') +
    sea(38) +
    line('M28 42H62M34 42V54M50 42V54', wood, 4.5) +
    fill(snow, 'M62 40H95L88 50H68ZM70 40V30H82V40Z'),
  'experience-the-huna-tribal-house':
    land(50) +
    fill(bark, 'M14 52V28L50 8 86 28V52Z') +
    line('M8 30L50 7 92 30', wood, 5) +
    fill(ink, 'M44 52V42Q50 36 56 42V52Z') +
    fill(
      redrock,
      'M24 40Q32 28 40 40 32 46 24 40ZM60 40Q68 28 76 40 68 46 60 40Z',
    ) +
    line('M38 26Q50 16 62 26Q50 34 38 26Z'),
  'forest-loop-trail-boardwalk':
    pine(18, 48, 42) +
    pine(82, 48, 44) +
    pine(34, 42, 28) +
    pine(66, 42, 30) +
    fill(meadow, 'M3 55V46Q50 38 97 46V55Z') +
    fill(sand, 'M28 55Q62 50 46 42H56Q76 50 62 55Z') +
    line('M42 50H62M50 45H62'),
  'grand-pacific-glacier':
    fill(stone, 'M3 42L16 10 32 28 36 42ZM97 42L84 8 70 26 64 42Z') +
    fill(ice, 'M22 44L30 30 38 20 44 8H56L62 20 70 30 78 44Z') +
    line('M46 14L42 42M54 14L58 42M50 14V42', stone, 3) +
    sea(44, deep),
  'beardslee-islands':
    sea(28) +
    fill(
      leaf,
      'M6 34Q10 20 18 24 24 14 32 24 40 24 42 34ZM56 36Q60 22 70 26 78 16 84 26 92 26 94 36ZM26 50Q30 36 42 40 50 32 58 40 68 38 72 50Z',
    ) +
    line('M6 35H42M56 37H94M26 51H72', sand, 3.5),
  'gloomy-knob':
    sea(48) +
    fill(stone, 'M6 50Q10 20 34 12 60 4 76 24L92 50Z') +
    fill(
      snow,
      'M34 38V28L30 20 38 22 52 20Q60 20 60 28V38H54V30H42V38ZM30 20L22 24 26 28 34 27Z',
    ) +
    line('M30 19L27 11M34 20L33 12'),
} satisfies Drawings

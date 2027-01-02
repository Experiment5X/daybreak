import {
  brick,
  deep,
  fill,
  haze,
  house,
  ice,
  land,
  line,
  pine,
  snow,
  stone,
  water,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'anaktuvuk-pass':
    fill(haze, 'M3 46L16 14 30 22 44 46ZM97 46L82 10 68 22 56 46Z') +
    land(46) +
    house(36, 52, 20, 20, '#5f8fa8') +
    house(66, 52, 20, 20, brick, stone),
  'arrigetch-peaks':
    fill(
      '#5d6a70',
      'M4 54L16 24 20 30 28 8 34 28 40 20 50 4 56 24 62 16 68 32 78 10 84 30 88 26 97 54Z',
    ) +
    line('M28 8L26 34M50 4L48 34M78 10L76 36') +
    fill(snow, 'M18 54L32 44 44 48 56 42 70 50 76 54Z'),
  'the-gates-of-the-arctic':
    fill(stone, 'M3 52V26L18 8 30 20 40 52Z') +
    fill('#5d6a70', 'M97 52V30L84 14 70 10 62 28 56 52Z') +
    fill(snow, 'M10 18L18 8 26 16 18 21ZM66 18L70 10 84 14 78 20Z') +
    fill(water, 'M42 42H54Q48 47 62 55H30Q46 48 42 42Z'),
  'walker-lake':
    fill(haze, 'M3 32L20 12 34 24 52 8 72 26 84 16 97 32Z') +
    fill(deep, 'M3 55V32H97V55Z') +
    line('M30 42H52M44 48H74', ice) +
    pine(10, 54, 30) +
    pine(24, 55, 20) +
    pine(90, 54, 28),
} satisfies Drawings

import {
  bark,
  brick,
  cream,
  fill,
  land,
  line,
  redrock,
  rock,
  sand,
  shade,
  snow,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'blue-mesa-trail':
    fill('#8ea3bd', 'M3 54L16 26 28 16 42 28 54 12H68L82 28 97 54Z') +
    line('M14 34Q28 28 44 36T84 34M9 44Q30 38 50 46T92 44', snow, 4) +
    line('M28 54Q52 52 48 46', sand, 4),
  'crystal-forest-trail':
    land(48, sand) +
    fill(bark, 'M14 46L62 26 70 40 24 54Z') +
    fill('#7d6bb0', 'M58 33Q58 22 68 22T80 33 68 45 58 33Z') +
    fill(snow, 'M64 33L68 27 73 33 68 39Z') +
    fill('#d9679a', 'M78 52L82 42 86 52ZM86 52L91 38 95 52Z') +
    line('M26 44L50 34'),
  'giant-logs-trail':
    land(50, sand) +
    fill(redrock, 'M8 30Q8 12 26 12H88Q96 16 96 30T88 48H26Q8 48 8 30Z') +
    fill('#e9c34f', 'M8 30Q8 12 24 12T40 30 24 48 8 30Z') +
    line('M16 30Q16 22 24 22T32 30 24 38 16 30Z', brick, 4) +
    line('M54 13Q50 30 54 47M74 13Q70 30 74 47'),
  'agate-bridge':
    fill(rock, 'M3 54V28H24L30 38 38 54ZM97 54V28H78L70 38 62 54Z') +
    fill(redrock, 'M10 18H90V30H10Z') +
    line('M26 18V30M46 18V30M66 18V30') +
    fill(shade, 'M32 30H68V36H32Z') +
    line('M38 54H62', sand, 3),
  'nizhoni-point':
    fill(redrock, 'M3 54V30Q20 24 40 30T97 26V54Z') +
    fill(brick, 'M3 54V42Q24 36 50 42T97 38V54Z') +
    fill('#5d5650', 'M3 30V18L20 14H50L58 22 97 18V26Q60 34 40 30T3 30Z') +
    line('M10 48H30M44 50H70', cream),
  'long-logs-trail':
    fill('#8ea3bd', 'M3 40L20 20 34 30 52 14 70 28 84 18 97 40V46H3Z') +
    fill(sand, 'M3 55V42H97V55Z') +
    fill(redrock, 'M8 40H36V48H8ZM40 40H60V48H40ZM64 40H92V48H64Z') +
    line('M22 41V47M50 41V47M78 41V47', '#e9c34f', 3),
} satisfies Drawings

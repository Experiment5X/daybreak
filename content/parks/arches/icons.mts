import {
  bark,
  fill,
  haze,
  land,
  line,
  paleBark,
  redrock,
  sand,
  snow,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'balanced-rock-viewpoint-and-trail':
    land(48, sand) +
    fill(redrock, 'M32 53L42 30H56L68 53Z') +
    fill(paleBark, 'M34 24L38 9 54 5 67 13 65 27 52 32 40 30Z') +
    line('M40 42H60M40 18L62 20'),
  'double-arch-viewpoint-and-trail':
    land(50, sand) +
    fill(bark, 'M34 53Q40 26 62 22 84 26 86 53H94Q94 14 62 12 36 14 26 53Z') +
    fill(redrock, 'M5 53Q8 8 46 7 70 8 72 53H60Q58 22 42 20 22 22 20 53Z'),
  'the-windows-viewpoint-and-trail':
    fill(
      redrock,
      'M4 54V26Q10 12 28 12 42 10 50 16 60 9 76 12 92 14 96 28V54ZM18 42H40Q42 24 29 23 17 24 18 42ZM60 42H82Q84 24 71 23 59 24 60 42Z',
    ) + line('M46 24V46M54 24V46'),
  'delicate-arch-viewpoint-trails':
    fill(sand, 'M3 55Q20 42 50 46 78 42 97 55Z') +
    fill(
      paleBark,
      'M28 50L30 30Q32 8 52 6 72 8 74 28L76 48H62L66 34Q64 20 52 20 42 20 42 34L44 50Z',
    ) +
    line('M30 32L41 34M66 30L74 30'),
  'park-avenue-viewpoint-and-trail':
    fill(sand, 'M3 55L40 32H60L97 55Z') +
    fill(
      redrock,
      'M3 52V8L12 5 16 9 28 8 32 16 40 18V36L22 50ZM97 52V12L88 7 80 12 72 10 66 20 60 22V36L78 50Z',
    ) +
    line('M14 14V46M26 16V42M86 16V46M74 18V42'),
  'courthouse-towers-viewpoint-and-trailhead':
    land(48, sand) +
    fill(redrock, 'M8 53L14 12 24 6 34 10 40 53Z') +
    fill(
      paleBark,
      'M50 53L54 22 60 17 64 24 68 14 74 15 76 26 82 20 88 24 92 53Z',
    ) +
    line('M22 16V44M66 30V48M78 32V48'),
  'panorama-point-viewing-area':
    fill(haze, 'M3 34L18 18 28 24 42 10 56 24 68 16 97 34Z') +
    fill(snow, 'M34 18L42 10 50 18 42 21Z') +
    fill(redrock, 'M3 48V34H12V30H24V36H38V31H46V36H62V29H76V35H97V48Z') +
    fill(sand, 'M3 55V47Q50 42 97 47V55Z'),
} satisfies Drawings

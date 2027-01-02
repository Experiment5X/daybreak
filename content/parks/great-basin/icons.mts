import {
  bark,
  broadleaf,
  cactus,
  cream,
  fill,
  haze,
  land,
  leaf,
  line,
  paleBark,
  redrock,
  sand,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'lehman-caves-tour':
    fill('#5d5650', 'M4 54V10Q50 0 96 10V54Z') +
    fill(sand, 'M12 12L16 30 20 12ZM80 11L84 30 88 11Z') +
    fill(sand, 'M62 24L96 36 92 42 58 30Z') +
    line('M36 52L40 34 44 52M40 36L54 30') +
    fill(redrock, 'M34 24Q40 12 46 24Z') +
    fill('#e9c34f', 'M50 52L54 30 70 52Z'),
  'lehman-caves':
    fill('#5d5650', 'M4 54V10Q50 0 96 10V54Z') +
    fill(cream, 'M18 20L66 8 70 14 22 27Z') +
    line('M28 26V36M38 23V40M48 20V34M58 18V30', sand, 4) +
    fill(sand, 'M70 54L74 12H80L84 54ZM14 54L20 42 26 54ZM44 54L50 44 56 54Z'),
  'mather-overlook':
    fill(haze, 'M3 42L16 30 34 34 58 10 70 24 97 42Z') +
    land(44, leaf) +
    fill(wood, 'M10 50V22H16V50ZM42 50V22H48V50Z') +
    fill(bark, 'M6 20H52V38H6Z') +
    line('M14 32L24 25 32 30 44 26', cream, 3),
  'wheeler-peak-overlook':
    fill(stone, 'M3 54L26 30 34 32 56 6 70 18 76 32 97 54Z') +
    fill('#5d6a70', 'M56 6L70 18 76 32 66 40 58 28Z') +
    fill(snow, 'M46 18L56 6 60 16 54 20ZM58 34L66 40 76 36 70 46H56Z'),
  'bristlecone-grove':
    fill(stone, 'M3 55L14 44H88L97 55Z') +
    fill(
      paleBark,
      'M30 50Q42 38 30 26L16 12 20 9 34 20 36 4 41 4 42 22 58 8 61 12 46 30Q50 42 58 50Z',
    ) +
    line('M38 24Q46 36 40 46') +
    fill(
      paleBark,
      'M72 50Q78 40 72 30L66 22 70 20 76 26 82 14 86 16 82 32Q82 42 88 50Z',
    ) +
    fill(leaf, 'M84 16Q92 10 94 20 90 26 82 22Z'),
  'stella-lake':
    fill(stone, 'M3 38V24L16 10 32 20 46 12 62 22 80 8 97 24V38Z') +
    fill(snow, 'M28 34L38 24 48 34ZM58 36L70 26 78 36Z') +
    fill('#3f9fb0', 'M8 46Q10 36 50 36T92 46Q84 55 50 55T8 46Z') +
    fill(shade, 'M3 55L8 46 18 48 22 55ZM78 55L84 48 97 50V55Z'),
  'hike-the-baker-creek-loop':
    land(36, cactus) +
    line('M50 32Q36 40 52 44T44 55', water, 8) +
    line('M26 48Q36 36 66 40', wood, 6) +
    line('M30 44V34M62 40V30M30 35L62 31', wood, 3) +
    broadleaf(14, 50, 36, '#e9c34f') +
    broadleaf(84, 52, 38, '#e9c34f'),
} satisfies Drawings

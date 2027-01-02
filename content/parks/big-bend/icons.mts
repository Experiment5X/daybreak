import {
  brick,
  broadleaf,
  cactus,
  deep,
  fill,
  haze,
  ink,
  land,
  line,
  paleBark,
  pine,
  rock,
  sand,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'chisos-basin-trailhead':
    fill(
      brick,
      'M3 50V30L16 16 26 24 32 20 38 46 62 46 66 22 74 10H84L88 26 97 32V50Z',
    ) +
    fill(haze, 'M38 46L46 32 54 36 62 46Z') +
    fill(sand, 'M3 55V47Q50 42 97 47V55Z') +
    pine(26, 54, 16) +
    pine(76, 54, 14),
  'boquillas-overlook':
    fill(haze, 'M3 32L16 14 30 18 44 8 66 12 82 18 97 30V38H3Z') +
    fill(sand, 'M3 55V34H97V55Z') +
    line('M3 50Q30 40 50 46T97 42', deep, 7) +
    fill(snow, 'M56 37V28H66V37ZM70 37V30H82V37ZM44 36V30H52V36Z'),
  'fossil-discovery-exhibit':
    land(48, sand) +
    fill(
      rock,
      'M10 30Q14 14 36 12L46 16 90 26 88 32 50 32 84 40 80 46 40 46 20 42Z',
    ) +
    fill(ink, 'M24 24Q32 18 36 26 32 32 24 30Z') +
    line('M56 32V37M64 32V38M72 32V38M80 32V37'),
  'castolon-historic-district':
    land(46, sand) +
    fill(paleBark, 'M12 52V24H78V52Z') +
    fill(wood, 'M6 34H84V28H6Z') +
    line('M10 52V34M28 52V34M62 52V34M82 52V34', wood, 3.5) +
    fill(ink, 'M40 52V38H50V52Z') +
    line('M90 53V40M90 46L95 40', cactus, 4),
  'homer-wilson-ranch-overlook':
    fill(brick, 'M3 46L22 18 34 26 56 8 66 20 78 14 97 40V50H3Z') +
    land(46, sand) +
    fill(stone, 'M26 52V34H74V52Z') +
    fill(shade, 'M20 36L30 27H70L80 36Z') +
    fill(ink, 'M46 52V40H54V52Z') +
    line('M32 42H38M62 42H68M33 48H40'),
  'dugout-wells':
    land(48, sand) +
    line('M26 53L32 22 38 53M28 42H36', wood, 3.5) +
    fill(
      snow,
      'M32 22L20 14 24 9ZM32 22L40 10 45 15ZM32 22L44 30 39 34ZM32 22L24 35 19 30Z',
    ) +
    broadleaf(68, 53, 42) +
    fill(stone, 'M44 53V46H56V53Z'),
  'hot-springs-historic-trail':
    fill(rock, 'M3 50V14L30 10 44 20 58 16 97 24V50Z') +
    fill(shade, 'M10 46H52V53H10ZM10 46V36H18V46') +
    fill(water, 'M18 47H46V51H18Z') +
    line(
      'M24 40Q20 34 24 30T24 20M34 40Q30 34 34 30T34 20M44 40Q40 34 44 30T44 20',
      snow,
      3.5,
    ) +
    fill(deep, 'M58 55Q66 42 97 40V55Z'),
} satisfies Drawings

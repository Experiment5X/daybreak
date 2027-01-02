import {
  bark,
  cactus,
  deep,
  fill,
  haze,
  ink,
  leaf,
  line,
  paleBark,
  redrock,
  rock,
  shade,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'canyon-rim-boardwalk':
    fill(leaf, 'M3 40Q10 14 40 22L50 34 60 22Q90 12 97 40Z') +
    fill(paleBark, 'M6 55L30 40H70L94 55Z') +
    line('M22 45H78M14 50H86') +
    line('M8 50V34L30 28V40M92 50V34L70 28V40M30 30H70M50 30V40', wood, 4),
  'new-river-gorge-bridge':
    fill(leaf, 'M3 54V22L16 28 30 54ZM97 54V22L84 28 70 54Z') +
    fill(deep, 'M26 55Q50 46 74 55Z') +
    line('M3 14H97', bark, 6) +
    line('M14 40Q50 4 86 40', bark, 5) +
    line('M24 16V30M36 16V24M64 16V24M76 16V30M14 16V38M86 16V38', ink, 2.4),
  grandview:
    fill(cactus, 'M3 54V22Q20 12 40 18 70 8 97 20V54Z') +
    line('M97 34Q56 26 30 36 14 46 42 50T97 48', ink, 10) +
    line('M95 34Q56 26 31 36 16 45 42 49T95 47', water, 6),
  'sandstone-falls-boardwalk':
    fill(water, 'M3 55V42H97V55Z') +
    fill(shade, 'M3 42V28H24L28 32 48 28 66 32 97 28V42Z') +
    line('M12 30V44M34 32V44M58 32V44M82 30V44', snow, 6) +
    line('M6 52L40 48 94 52', wood, 6) +
    line(
      'M14 50V40M40 47V38M66 48V40M88 50V40M14 41L40 38 66 40 88 41',
      wood,
      3,
    ),
  'sandstone-falls-overlook':
    fill(leaf, 'M3 24Q24 8 48 16T97 12V30H3Z') +
    fill(water, 'M3 55V28H97V55Z') +
    fill(cactus, 'M36 36Q50 28 66 36 52 44 36 36Z') +
    line('M6 42L18 38 30 44 44 48 58 44 74 46 94 38', snow, 6) +
    line('M10 50H24M70 52H88', deep, 3),
  'nuttallburg-historic-site':
    fill(leaf, 'M3 54V8Q40 10 97 44V54Z') +
    line('M16 16L66 44', wood, 7) +
    line('M30 26V54M46 34V54', ink, 3) +
    fill(shade, 'M56 54V28L72 18 90 28V54Z') +
    fill(ink, 'M64 54V42H82V54Z') +
    fill(wood, 'M6 20V8H20V20Z') +
    line('M62 32H84'),
  'long-point-trail':
    fill(haze, 'M3 28Q30 14 56 24T97 20V34H3Z') +
    fill(leaf, 'M30 55Q50 36 97 34V55Z') +
    fill(rock, 'M3 55V30H44L60 36 52 42 40 44 36 55Z') +
    line('M3 38H42') +
    line('M22 30V18', redrock, 6) +
    line('M22 11V11', wood, 7) +
    line('M18 30L20 24M26 30L24 24', ink, 3) +
    line('M66 40H96', bark, 4),
} satisfies Drawings

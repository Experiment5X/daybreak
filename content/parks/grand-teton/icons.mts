import {
  bark,
  deep,
  fill,
  haze,
  ice,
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
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'cathedral-group-turnout':
    fill(stone, 'M3 50L20 24 30 32 48 4 60 26 68 16 78 30 97 50Z') +
    fill(
      snow,
      'M40 17L48 4 56 18 50 24 45 18ZM15 32L20 24 26 29 20 34ZM64 21L68 16 74 24 69 28Z',
    ) +
    fill(meadow, 'M3 55V48H97V55Z'),
  'cascade-canyon-turnout':
    fill(stone, 'M3 52V24L18 8 34 26 48 52ZM97 52V20L82 6 64 24 52 52Z') +
    fill(haze, 'M42 42L50 28 58 42Z') +
    land(50, leaf) +
    line('M50 42V46L46 50', snow, 5) +
    pine(24, 54, 16) +
    pine(76, 54, 16),
  'chapel-of-the-transfiguration':
    fill(stone, 'M3 36L22 20 50 4 66 20 76 16 97 36Z') +
    land(48) +
    fill(wood, 'M30 52V32L50 18 70 32V52Z') +
    line('M25 35L50 17 75 35', bark, 5) +
    line('M50 17V7M46 11H54') +
    line('M34 40H42M58 40H66M34 46H42M58 46H66') +
    fill(ice, 'M45 52V36Q50 30 55 36V52Z'),
  'colter-bay-lakeshore-trail':
    fill(haze, 'M3 30L24 12 36 22 50 8 66 24 97 30Z') +
    fill(deep, 'M3 50V30H97V44Q50 36 3 50Z') +
    fill(meadow, 'M3 55V48Q50 32 97 42V55Z') +
    line('M8 54Q40 42 94 48', sand, 5) +
    pine(78, 46, 32) +
    pine(90, 46, 26),
  'colter-bay-marina-boat-launch':
    sea(40) +
    fill(stone, 'M3 55L8 40H42L30 55Z') +
    fill(snow, 'M40 34H94L86 46H50Z') +
    fill(redrock, 'M50 34L58 24H74L78 34Z') +
    line('M84 34V18') +
    fill(redrock, 'M84 18L96 22 84 27Z') +
    line('M16 46H34'),
  'cunningham-cabin':
    fill(haze, 'M3 34L30 14 46 24 60 10 97 34Z') +
    land(46, sand) +
    fill(bark, 'M12 52V34H40V52ZM60 52V34H88V52Z') +
    fill(wood, 'M6 36L16 24H84L94 36Z') +
    line('M12 40H40M12 46H40M60 40H88M60 46H88'),
  'blacktail-ponds-overlook':
    land(36) +
    fill(
      water,
      'M8 40Q20 32 40 38 36 48 18 46ZM48 48Q60 38 90 46 80 56 58 54Z',
    ) +
    fill(
      wood,
      'M50 26H74Q80 24 82 18L92 20 94 26 86 30 80 34V44H76V35H58V44H54V34Z',
    ) +
    line('M84 18L78 6M88 18L94 6M80 11L72 8M92 11L97 9', wood, 3.5),
} satisfies Drawings

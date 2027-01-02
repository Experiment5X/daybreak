import {
  bark,
  cream,
  fill,
  haze,
  ice,
  ink,
  land,
  line,
  picnicTable,
  pine,
  redrock,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'denali-s-mountain-vista':
    fill(snow, 'M3 46L18 30 28 34 44 10 52 6 62 16 70 14 84 32 97 46Z') +
    line('M44 10L40 24 48 30M62 16L58 28 66 34', stone, 3) +
    fill(bark, 'M3 55V44Q50 36 97 44V55Z') +
    pine(14, 54, 18) +
    pine(88, 54, 16),
  'sled-dog-kennels':
    land(50, snow) +
    fill(
      stone,
      'M24 50V32L16 22V10L24 16 32 15 38 9V22L42 28H66Q80 26 84 12 92 22 84 34L80 38V50H72V40H46V50H38V42L32 50Z',
    ) +
    fill(snow, 'M18 24L30 26 38 38 30 42 24 36Z') +
    line('M28 21V21', ink, 4),
  'savage-river':
    fill(haze, 'M3 40L20 12 38 32 46 40ZM97 40L82 10 64 30 54 40Z') +
    land(40, bark) +
    fill(water, 'M44 40H56Q50 46 62 49L74 55H28Q46 48 44 40Z') +
    line('M26 38Q50 30 76 38', wood, 4) +
    line('M28 38V46M74 38V46', wood, 4),
  'riley-creek-picnic-area':
    land(48) + pine(14, 52, 42) + pine(88, 52, 40) + picnicTable(50, 52, 42),
  'teklanika-river-rest-area':
    fill(haze, 'M3 32L22 14 36 24 54 10 72 24 84 18 97 32Z') +
    fill(stone, 'M3 55V30H97V55Z') +
    line(
      'M10 34Q30 40 46 36T92 42M6 44Q30 38 50 46T94 50M30 38Q40 46 56 41',
      ice,
      4.5,
    ),
  'polychrome-overlook':
    fill('#e9c34f', 'M3 54L20 20 32 32 42 54Z') +
    fill(redrock, 'M26 54L46 12 62 30 72 54Z') +
    fill(haze, 'M58 54L76 18 97 46V54Z') +
    line('M40 26L50 30 58 26M70 32L78 36 86 30M14 34L22 38 30 32', cream, 3.5),
} satisfies Drawings

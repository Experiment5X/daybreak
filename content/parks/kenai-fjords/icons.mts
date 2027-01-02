import {
  bark,
  brick,
  cream,
  deep,
  fill,
  haze,
  ice,
  ink,
  land,
  leaf,
  line,
  pine,
  redrock,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'exit-glacier-outwash-plain':
    fill(ice, 'M36 30L44 10H58L66 30Z') +
    fill(haze, 'M3 32L22 10 44 32ZM97 32L80 8 58 32Z') +
    fill(stone, 'M3 55V32H97V55Z') +
    line('M50 34Q30 42 44 46T18 54M52 34Q74 42 58 46T84 54M50 36V54', water, 4),
  'exit-glacier-2010-sign-and-end-of-trail':
    fill(ice, 'M30 52L38 30 34 18 50 8 72 6 96 14V52Z') +
    line('M50 14L46 32 52 46M66 12L62 30 68 46M82 14L80 32 86 46', deep, 3) +
    fill(wood, 'M16 54V28H21V54Z') +
    fill(bark, 'M5 14H33V32H5Z') +
    line('M11 20H27M11 26H22', cream, 3),
  'explore-the-exit-glacier-area-in-a-couple-of-hours':
    fill(haze, 'M3 32L26 10 46 26 70 6 97 32V38H3Z') +
    fill(ice, 'M48 36L62 16 76 14 84 36Z') +
    land(40, leaf) +
    fill(redrock, 'M24 54V30Q24 22 34 22T44 30V54Z') +
    fill(brick, 'M28 42H40V51H28Z') +
    line('M28 32H40M30 22Q30 15 34 15T38 22M24 36H20V50H24M44 36H48V50H44'),
  'harding-icefield-trailhead':
    land(48) +
    pine(14, 52, 42) +
    pine(88, 52, 44) +
    fill(wood, 'M30 54V20H35V54ZM66 54V20H71V54Z') +
    fill(shade, 'M24 20L50 8 77 20Z') +
    fill(ice, 'M35 24H66V42H35Z') +
    line('M39 38L47 28 53 34 58 29 63 38'),
  'hike-the-harding-icefield-trail':
    fill(snow, 'M3 54V32Q24 24 50 28T97 26V54Z') +
    fill(
      '#5d6a70',
      'M14 30L22 12 32 29ZM44 28L56 6 70 28ZM78 28L86 16 94 27Z',
    ) +
    line('M12 40Q30 34 48 40M30 48Q56 42 84 46', stone, 3),
  'marmot-meadows':
    land(44) +
    fill(stone, 'M10 52L18 40H50L60 52Z') +
    fill(bark, 'M26 42Q20 24 30 18L30 10 36 8 48 10 52 17 46 22Q52 32 50 42Z') +
    fill(cream, 'M36 40Q32 28 40 24 48 32 46 40Z') +
    line('M42 14V14', ink, 4) +
    line('M72 50V34M86 50V30', leaf, 3.5) +
    fill('#7d6bb0', 'M66 36L72 16 78 36ZM80 32L86 12 92 32Z'),
} satisfies Drawings

import {
  brick,
  cream,
  fill,
  haze,
  leaf,
  line,
  paleBark,
  redrock,
  sand,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'grand-view-point-overlook-and-trail':
    fill(haze, 'M3 24L30 18 60 22 97 16V30H3Z') +
    fill(paleBark, 'M3 50V28H97V50Z') +
    fill(brick, 'M14 50L24 38 34 42 40 34 46 44 54 36 62 42 72 34 86 50Z') +
    fill(redrock, 'M3 55V40H20L28 55ZM97 55V42H82L74 55Z') +
    line('M12 38V30M8 30H16'),
  'green-river-overlook':
    fill(redrock, 'M3 50V16H22L28 26H72L78 14H97V50Z') +
    fill(sand, 'M3 55V32Q50 26 97 32V55Z') +
    line('M52 32Q78 36 54 41 20 46 62 53', leaf, 7) +
    line('M6 22H20M80 22H95'),
  'mesa-arch-trail':
    fill(haze, 'M14 38L30 22 42 28 54 18 70 30 86 38Z') +
    fill(
      redrock,
      'M3 54V22Q24 10 52 12 82 12 97 24V54H84Q84 30 66 26 44 22 24 28 18 34 18 54Z',
    ) +
    fill(brick, 'M18 54L32 38 42 44 54 36 84 54Z'),
  'shafer-trail-viewpoint':
    fill(redrock, 'M3 54V10H30L40 24 60 34 97 42V54Z') +
    line('M18 16L36 24 14 30 52 36 20 42 78 49', cream, 4),
  'buck-canyon-overlook':
    fill(haze, 'M3 26L20 12 32 20 46 10 60 22 97 26V32H3Z') +
    fill(sand, 'M3 54V28H30L40 54ZM97 54V28H74L62 54Z') +
    fill(redrock, 'M30 28H74L62 54H40Z') +
    fill(brick, 'M40 28H64L56 54H46Z') +
    line('M8 38H30M72 38H92'),
  'big-spring-canyon-overlook-and-trailhead':
    fill(
      redrock,
      'M6 54V30Q4 20 12 20 20 20 19 30V54ZM24 54V24Q22 12 32 12 42 12 40 24V54ZM46 54V32Q44 22 53 22 62 22 60 32V54ZM66 54V20Q64 8 76 8 88 8 86 20V54Z',
    ) + line('M6 38H19M24 32H40M24 42H40M46 42H60M66 28H86M66 40H86', cream, 4),
  'wooden-shoe-arch-overlook':
    fill(sand, 'M3 55V46Q50 40 97 46V55Z') +
    fill(
      redrock,
      'M8 46V36H20V26Q28 20 42 24 62 30 80 24L90 18 92 30Q88 46 74 46ZM30 40H46Q46 30 38 30 30 30 30 40Z',
    ) +
    line('M54 38H82', cream),
} satisfies Drawings

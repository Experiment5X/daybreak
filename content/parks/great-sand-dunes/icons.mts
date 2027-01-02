import {
  bark,
  brick,
  crown,
  fill,
  haze,
  ink,
  land,
  line,
  redrock,
  sand,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'the-dunefield':
    fill(haze, 'M3 32L18 10 32 22 46 6 62 20 80 8 97 30V36H3Z') +
    fill(sand, 'M3 54V42L24 26 42 38 62 22 80 36 97 30V54Z') +
    fill('#c48a52', 'M24 26L42 38 50 54 30 46ZM62 22L80 36 88 54 70 44Z'),
  'medano-creek':
    fill(sand, 'M3 40L26 22 46 32 70 14 97 34V42H3Z') +
    fill('#c48a52', 'M70 14L97 34V42H78Z') +
    fill(water, 'M3 55V42Q50 36 97 42V55Z') +
    line(
      'M8 46Q16 42 24 46T40 46M52 49Q60 45 68 49T84 49M20 52Q28 48 36 52',
      snow,
      3,
    ),
  'high-dune-on-first-ridge':
    fill(sand, 'M3 54L40 22 58 8 74 26 97 54Z') +
    fill('#c48a52', 'M58 8L74 26 97 54H56L64 34 54 22Z') +
    line('M16 48L20 44M26 39L30 35M36 30L40 26M46 21L50 17', wood, 4) +
    line('M58 8V4'),
  'explore-the-dunes':
    fill(sand, 'M3 54V46Q24 20 44 34 62 46 97 26V54Z') +
    fill(
      wood,
      'M50 34L54 22 50 12H60L62 24 68 34 66 40 62 38 58 30 54 42 49 40Z',
    ) +
    fill(brick, 'M44 24V10H52V24Z') +
    fill('#e9c34f', 'M50 8Q56 0 62 8Z') +
    line('M68 18L74 42'),
  'sandboarding-and-sand-sledding':
    fill(sand, 'M3 54V8Q28 14 48 32T97 50V54Z') +
    fill(redrock, 'M30 20Q28 14 34 16L72 40Q76 46 68 44Z') +
    line('M44 26L50 16 58 32M50 16L54 8M50 18L38 12M50 18L62 18', ink, 5) +
    line('M78 38L84 32M84 42L90 38', '#c48a52', 4),
  'hike-montville-nature-trail-or-mosca-pass-trail':
    fill(haze, 'M3 34L30 10 50 24 72 8 97 32V40H3Z') +
    land(42) +
    fill(bark, 'M28 53V20H36V53Z') +
    crown(32, 24, 18, 18) +
    fill(bark, 'M66 53V24H73V53Z') +
    crown(70, 28, 16, 18) +
    line('M44 54Q56 48 48 40', sand, 5),
} satisfies Drawings

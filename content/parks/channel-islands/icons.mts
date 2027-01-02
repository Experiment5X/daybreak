import {
  cactus,
  cream,
  deep,
  fill,
  ink,
  line,
  meadow,
  rock,
  sand,
  sea,
  shade,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'arch-point':
    fill(water, 'M3 40H97V55H3Z') +
    fill(rock, 'M3 50V20Q30 14 62 18L86 24 90 50H78Q78 34 68 34 58 34 58 50Z') +
    fill(cactus, 'M3 24V14Q30 8 62 14L86 24Q50 20 3 24Z') +
    line('M12 14V7M24 11V5M38 11V5', '#e9c34f', 5),
  'arch-rock-pasawaph-hoti-or-awastimoto':
    sea(42) +
    fill(
      shade,
      'M16 50L22 28 34 12 48 8 64 14 76 30 82 50H62Q62 30 50 30 38 30 38 50Z',
    ) +
    line('M30 24L40 20M60 22L68 30M24 40H32', cream) +
    fill(shade, 'M88 50L90 42 95 50Z'),
  'cavern-point':
    sea(44) +
    fill(rock, 'M3 50V16L40 12 58 20 66 50Z') +
    fill(
      ink,
      'M14 50Q14 32 24 32 34 32 34 50ZM44 50Q44 38 50 38 56 38 56 50Z',
    ) +
    fill(meadow, 'M3 20V12L40 8 58 20 40 17Z') +
    fill(deep, 'M72 48Q82 36 94 46L90 51H74Z') +
    line('M82 38Q80 30 74 30M82 38Q84 30 90 30', snow),
  'becher-s-bay':
    fill(sand, 'M3 42Q20 24 48 26L40 34Q24 38 18 50H3Z') +
    sea(42) +
    line('M30 40H94M36 40V54M50 40V54M64 40V54M78 40V54M90 40V54', wood, 4) +
    fill(snow, 'M64 36V26H76V36Z') +
    line('M76 28L88 18V30'),
  'anacapa-island-landing-dock':
    sea(46) +
    fill(rock, 'M3 50V10H44L50 22 52 50Z') +
    line('M20 12L32 20 22 28 42 34 30 42 56 44', wood, 3.5) +
    line('M54 50V38M72 50V38M50 38H78', wood, 4) +
    fill(snow, 'M76 50L80 44H96L92 52H78Z'),
} satisfies Drawings

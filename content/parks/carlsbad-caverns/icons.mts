import {
  cream,
  crown,
  fill,
  line,
  meadow,
  paleBark,
  rock,
  sand,
  shade,
  trunk,
  water,
  wood,
  cactus,
  ink,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  entrance:
    fill(rock, 'M3 55V24Q24 8 52 8 80 10 97 26V55Z') +
    fill(ink, 'M22 55Q18 26 50 22 82 26 78 55Z') +
    line('M34 54L56 49 40 44 58 39 46 35', sand, 3),
  bigroom:
    fill('#6b5a52', 'M3 6H97V55H3Z') +
    fill(
      sand,
      'M10 6L16 26 22 6ZM30 6L35 20 40 6ZM60 6L66 24 72 6ZM80 6L85 18 90 6Z',
    ) +
    fill(
      paleBark,
      'M36 55L42 26Q48 12 54 26L62 55ZM10 55L18 36 26 55ZM72 55L80 34 90 55Z',
    ) +
    line('M41 36H55M39 45H59'),
  kings:
    fill('#6b5a52', 'M3 6H97V55H3Z') +
    fill(
      cream,
      'M12 6H88Q90 30 82 36 80 24 74 24 72 42 64 42 62 26 56 26 52 48 46 46 44 26 38 26 34 40 28 38 26 24 20 24 16 32 12 28Z',
    ) +
    line('M28 8V30M46 8V38M64 8V34'),
  bats:
    fill(rock, 'M3 55V44Q26 34 50 40 76 34 97 46V55Z') +
    [
      'M30 22Q20 8 8 12 14 16 14 24 22 20 30 30 38 20 46 24 46 16 52 12 40 8 30 22Z',
      'M74 18Q68 9 60 11 64 14 64 19 69 17 74 23 79 17 84 19 84 14 88 11 80 9 74 18Z',
      'M66 38Q61 31 55 33 58 35 58 39 62 37 66 42 70 37 74 39 74 35 77 33 71 31 66 38Z',
    ]
      .map((b) => fill(ink, b))
      .join(''),
  nature:
    fill(sand, 'M3 55Q50 40 97 55Z') +
    fill(
      cactus,
      'M34 50Q20 40 28 28 42 24 48 38 48 48 40 51ZM40 28Q34 14 46 9 58 12 54 26 50 32 44 31ZM52 49Q46 36 58 28 72 30 70 44 64 52 56 51Z',
    ) +
    fill(
      '#d85a7a',
      'M42 9L40 3 46 6 51 3 50 10ZM60 28L58 22 63 24 68 21 67 29Z',
    ) +
    line('M34 38H36M46 20H48M60 40H62', ink, 3),
  overlook:
    fill(sand, 'M3 55V18L28 20 40 38 48 55ZM97 55V14L74 18 62 36 52 55Z') +
    line('M3 30L33 32M97 28L68 30M3 42L41 44M97 42L58 43') +
    fill(meadow, 'M36 55Q50 44 64 55Z'),
  guano:
    fill(sand, 'M3 55V26L40 18 97 44V55Z') +
    fill(paleBark, 'M26 16H56L52 34H30Z') +
    line('M20 38L70 48', ink, 3) +
    fill(shade, 'M34 34L42 36 40 44 32 42ZM50 37L58 39 56 47 48 45Z') +
    fill(ink, 'M30 16Q42 6 52 16Z'),
  desertdrive:
    fill(paleBark, 'M3 40V22L20 12 40 24 60 10 84 20 97 34V40Z') +
    fill(meadow, 'M3 36H97V55H3Z') +
    fill(sand, 'M36 55Q70 46 44 42 30 38 50 34L56 35Q44 38 60 42 88 48 66 55Z'),
  springs:
    fill(meadow, 'M3 55Q50 38 97 55Z') +
    trunk(24, 50, 6, 24, wood) +
    crown(24, 30, 19, 20) +
    trunk(76, 50, 6, 24, wood) +
    crown(76, 30, 19, 20) +
    fill(water, 'M30 50Q50 40 70 50 50 60 30 50Z'),
  slaughter:
    fill(rock, 'M3 55V10L26 14 34 34 44 55ZM97 55V8L76 12 66 32 56 55Z') +
    fill(ink, 'M12 40Q12 26 20 26 28 28 26 40Z') +
    fill(sand, 'M42 55L48 42H54L60 55Z') +
    line('M97 26L72 28M97 40L62 42M3 20L28 22'),
} satisfies Drawings

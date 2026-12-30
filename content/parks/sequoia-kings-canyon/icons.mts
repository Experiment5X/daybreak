import {
  bark,
  cream,
  crown,
  fill,
  ground,
  line,
  meadow,
  pine,
  rock,
  shade,
  trunk,
  water,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  sherman:
    crown(50, 20, 26, 15) +
    trunk(50, 54, 20, 38) +
    line('M42 22V44M57 20V46') +
    line('M8 55H92M12 55V46M24 55V48M76 55V48M88 55V46M8 49H28M72 49H92'),
  moro:
    fill(rock, 'M10 55Q18 22 44 12 66 8 78 28 86 40 92 55Z') +
    fill(shade, 'M52 10Q58 30 54 55H92Q86 40 78 28 66 8 52 10Z') +
    line('M22 50L32 44 28 38 40 32 36 26 46 20') +
    ground,
  crescent:
    fill('#a9b858', 'M3 55Q8 34 50 33 92 34 97 55Z') +
    line('M20 48V42M34 45V39M50 50V43M64 45V39M78 49V43') +
    crown(14, 17, 11, 11) +
    trunk(14, 42, 7, 26) +
    crown(86, 17, 11, 11) +
    trunk(86, 42, 7, 26) +
    pine(38, 34, 18) +
    pine(62, 34, 18),
  log:
    fill(bark, 'M3 26L70 20Q88 19 95 32 90 48 72 48H3Z') +
    fill(cream, 'M30 48V36Q40 28 52 36V48Z') +
    line('M8 32H24M60 28H78M62 36H84M62 42H76') +
    fill(meadow, 'M3 55V48H30V55ZM52 55V48H97V55Z'),
  tokopah:
    fill(rock, 'M3 55L10 18 26 8 40 20 50 30 62 18 78 6 97 24V55Z') +
    fill(cream, 'M47 26H54L50 34 58 40 52 46 62 55H42L46 46 42 40 46 34Z') +
    line('M22 18L20 36M78 16L76 34') +
    pine(14, 56, 17) +
    pine(86, 56, 17),
  baldy:
    fill(shade, 'M3 44L22 30 38 38 60 24 97 44V55H3Z') +
    fill(rock, 'M22 55Q32 24 56 20 80 24 90 55Z') +
    line('M42 34Q50 28 58 30M66 36Q72 42 74 48') +
    pine(12, 56, 22) +
    pine(24, 57, 16),
  buena:
    fill(meadow, 'M3 55L24 34 50 26 78 34 97 55Z') +
    fill(
      rock,
      'M30 32Q30 18 42 18 52 18 52 30ZM50 30Q50 12 62 12 74 13 72 32Z',
    ) +
    line('M36 26H44M58 20H66') +
    pine(16, 54, 18) +
    pine(86, 54, 18),
  grant:
    crown(50, 18, 24, 14) +
    trunk(50, 54, 18, 38) +
    crown(14, 30, 9, 9) +
    trunk(14, 54, 5, 24) +
    crown(86, 30, 9, 9) +
    trunk(86, 54, 5, 24) +
    line('M42 22V42M57 20V44M3 55H97'),
  panoramic:
    fill(shade, 'M3 38L14 22 24 30 38 12 50 26 62 14 74 28 86 18 97 34V44H3Z') +
    fill(cream, 'M38 12L46 22 39 21 32 20ZM62 14L70 24 62 22 56 20Z') +
    fill(meadow, 'M3 55V44Q50 32 97 44V55Z') +
    line('M30 55V42M50 55V40M70 55V42M26 46H74'),
  zumwalt:
    fill(rock, 'M3 40V14L18 8 30 24 36 38ZM64 38L70 20 84 8 97 16V40Z') +
    fill('#a9b858', 'M3 38Q50 30 97 38V55H3Z') +
    fill(water, 'M44 36Q34 44 52 47 66 50 56 55H76Q82 46 64 43 50 40 54 36Z') +
    pine(20, 50, 16) +
    pine(84, 50, 16),
  roaring:
    fill(
      shade,
      'M3 55V10L30 8 40 16 38 40 24 55ZM97 55V12L72 8 60 16 62 40 78 55Z',
    ) +
    fill(cream, 'M40 16H60L62 40H38Z') +
    line('M46 20V36M54 20V36', '#5fb0b5') +
    fill(water, 'M24 55L38 40H62L78 55Z') +
    line('M36 50H48M54 46H62', cream),
} satisfies Drawings

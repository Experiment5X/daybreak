import {
  cream,
  crown,
  fill,
  ground,
  ink,
  line,
  meadow,
  pine,
  rock,
  shade,
  trunk,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  falls:
    fill(rock, 'M3 55V16L20 9 42 13 47 18 54 12 78 8 97 18V55Z') +
    fill(cream, 'M45 16H52L56 34H42ZM47 34H52L58 55H40Z') +
    line('M16 20V36M28 18V30M70 18V38M84 22V36') +
    fill(meadow, 'M3 55Q18 44 36 55ZM62 55Q80 44 97 55Z'),
  elcap:
    fill(rock, 'M8 55L12 26 24 13 46 7 62 13 72 30 90 55Z') +
    fill(shade, 'M46 7L52 26 48 55H90L72 30 62 13Z') +
    line('M24 20L22 38M35 16L34 30M62 26L66 42') +
    pine(16, 56, 16) +
    pine(28, 57, 13) +
    pine(84, 57, 15),
  halfdome:
    fill(rock, 'M22 55L30 34 33 14 40 8Q62 6 74 26L86 55Z') +
    fill(shade, 'M22 55L30 34 33 14 40 8 45 9 44 28 50 55Z') +
    line('M60 18L64 32M70 32L74 46') +
    ground,
  bridalveil:
    fill(rock, 'M3 55V20L22 8 44 11 50 18 58 10 80 14 97 28V55Z') +
    fill(cream, 'M48 16H55Q56 34 66 50H44Q50 34 48 16Z') +
    line('M18 20L16 38M32 16V30M76 24V40') +
    fill(meadow, 'M3 55Q24 42 46 51 72 43 97 55Z'),
  tunnel:
    fill(shade, 'M3 55V12Q50 0 97 12V55H80V34Q80 18 50 18 20 18 20 34V55Z') +
    fill(cream, 'M20 55V34Q20 18 50 18 80 18 80 34V55Z') +
    fill(rock, 'M20 48V30L32 25 38 42 58 42 64 27 72 30 80 40V48Z') +
    fill(meadow, 'M20 55V46Q50 38 80 46V55Z'),
  mirror:
    fill(rock, 'M14 32L26 13 38 21 52 7 70 22 86 32Z') +
    fill(water, 'M3 34Q50 26 97 34 92 55 50 55 8 55 3 34Z') +
    fill('#d9e3cf', 'M26 36H74L62 45 52 51 38 43Z', 'none') +
    line('M20 42H32M66 45H80M44 50H58', cream) +
    pine(10, 36, 18) +
    pine(91, 36, 18),
  vernal:
    fill(rock, 'M3 55V14H36L40 18H66L70 14H97V55Z') +
    fill(cream, 'M38 18H68L70 50H34Z') +
    line('M46 22V44M54 22V46M61 22V42', '#5fb0b5') +
    fill(water, 'M24 55Q30 46 52 48 74 46 82 55Z') +
    line('M8 50H16V44H22V38H28V32'),
  glacier:
    fill(rock, 'M46 55L56 28 66 14 82 20 97 40V55Z') +
    fill(meadow, 'M3 55Q40 42 97 50V55Z') +
    fill(shade, 'M3 55V28L30 24 48 28 44 34 34 36 30 55Z') +
    line('M8 26V14M20 24V13M32 23V14M4 18H36'),
  sentinel:
    fill(rock, 'M6 52Q18 18 50 16 82 18 94 52Z') +
    line('M28 30Q36 24 46 24M60 28Q72 34 78 44M30 44Q44 38 56 42') +
    line('M52 16V6M52 10L44 6M52 11L60 7', wood, 3) +
    ground,
  grove:
    crown(30, 22, 20, 16) +
    crown(72, 20, 18, 15) +
    trunk(30, 54, 14, 34) +
    trunk(72, 54, 12, 36) +
    fill(ink, 'M27 54Q27 44 30 42 34 44 34 54Z') +
    line('M3 55H97'),
  tuolumne:
    fill(rock, 'M3 40L20 22 32 30 46 14 62 32 80 18 97 40Z') +
    fill('#a9b858', 'M3 38Q50 30 97 38V55H3Z') +
    fill(water, 'M58 36Q44 42 60 45 74 49 58 55H76Q88 48 70 43 58 40 66 36Z') +
    pine(14, 46, 18) +
    pine(26, 48, 14),
  hetch:
    fill(rock, 'M3 36V20L18 10 34 20 40 34ZM60 34L68 14 82 8 97 20V36Z') +
    fill(water, 'M3 34H97V46H3Z') +
    fill(shade, 'M3 44Q50 54 97 44V55H3Z') +
    line('M76 14V34', cream, 4) +
    line('M20 48V55M36 50V55M52 51V55M68 50V55M84 47V55'),
} satisfies Drawings

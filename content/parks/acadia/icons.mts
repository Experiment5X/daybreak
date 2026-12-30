import {
  cream,
  fill,
  leaf,
  line,
  meadow,
  paleBark,
  pine,
  rock,
  sand,
  shade,
  trunk,
  water,
  ink,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  jordan:
    fill(
      leaf,
      'M8 36Q14 12 32 12 48 14 50 36ZM48 36Q52 16 66 16 84 17 92 36Z',
    ) +
    fill(water, 'M3 36H97V55H3Z') +
    line('M18 44H36M56 48H78', cream),
  bubbles:
    fill(leaf, 'M3 55Q10 40 30 38 60 36 97 55Z') +
    fill(rock, 'M16 42Q34 24 60 26 78 28 88 46 50 34 16 42Z') +
    fill(shade, 'M52 27Q48 10 62 7 78 8 78 20 76 28 66 28Z') +
    line('M62 8Q58 16 62 22'),
  cadillac:
    fill('#e2a58c', 'M3 55Q22 20 50 16 78 18 97 55Z') +
    fill('#b9785f', 'M50 16Q58 34 52 55H97Q78 18 50 16Z') +
    pine(16, 55, 20) +
    pine(28, 56, 16) +
    pine(84, 56, 20) +
    pine(72, 57, 15),
  sieur:
    fill(meadow, 'M3 55Q50 42 97 55Z') +
    trunk(14, 52, 4, 44, cream) +
    trunk(30, 49, 3, 40, cream) +
    trunk(70, 49, 3, 40, cream) +
    trunk(86, 52, 4, 44, cream) +
    line('M12 20H16M13 34H17M29 26H31M69 22H71M85 18H88M84 32H87') +
    fill(paleBark, 'M36 56L46 34H54L64 56ZM41 46H59'),
  beehive:
    fill('#e2a58c', 'M12 55Q10 24 34 12 58 2 78 20 90 32 90 55Z') +
    line('M20 40Q48 34 88 38M28 22Q50 18 76 22') +
    line('M42 52V48H52V52M46 44V40H56V44M42 34V30H52V34', ink, 3),
  sandbeach:
    fill(water, 'M3 20H97V55H3Z') +
    fill(shade, 'M3 34V14Q16 8 26 18L32 32ZM97 34V12Q84 8 74 18L68 32Z') +
    fill(sand, 'M3 55V44Q26 30 50 32 76 32 97 44V55Z') +
    line('M30 26Q38 22 46 26M52 24Q60 20 66 24', cream),
  thunder:
    fill('#e2a58c', 'M3 55V22L26 18 38 34 40 55ZM97 55V22L74 18 62 34 60 55Z') +
    fill(water, 'M38 55V44H62V55Z') +
    fill(
      cream,
      'M42 46Q34 30 40 16 44 22 46 10 50 2 54 12 58 20 62 16 66 30 58 46Z',
    ) +
    line('M50 18V38'),
  barisland:
    fill(water, 'M3 28H97V55H3Z') +
    fill(leaf, 'M44 30Q48 14 62 14 80 12 92 30Z') +
    fill(sand, 'M58 30H70Q60 40 36 55H10Q50 42 58 30Z') +
    pine(60, 20, 14) +
    pine(74, 18, 14),
  acadiamtn:
    fill(water, 'M3 40H97V55H3Z') +
    fill(leaf, 'M3 42L8 24 26 12 42 28 48 42Z') +
    fill(meadow, 'M54 42L62 24 78 16 97 30V42Z') +
    line('M44 47V41M40 48H50L48 52H42Z') +
    fill(cream, 'M45 46V32L54 45Z'),
  wonderland:
    fill(water, 'M3 24H97V40H3Z') +
    fill('#e2a58c', 'M3 55V38Q20 32 34 40H66Q82 32 97 40V55Z') +
    fill(water, 'M32 48Q50 40 70 48 52 56 32 48Z') +
    fill(
      '#d9774a',
      'M50 41L52 45 57 46 53 48 54 52 50 50 46 52 47 48 43 46 48 45Z',
    ) +
    pine(12, 36, 26) +
    pine(24, 35, 20),
  lighthouse:
    fill(shade, 'M3 55V42L30 36 74 38 90 50 97 55Z') +
    fill(cream, 'M42 38L45 14H57L60 38Z') +
    fill('#b5482f', 'M43 14V6L51 2 59 6V14Z') +
    fill(cream, 'M62 38V28L72 21 82 28V40Z') +
    pine(20, 40, 28),
  schoodic:
    fill(water, 'M3 18H97V55H3Z') +
    fill(cream, 'M52 40Q50 20 62 12 62 20 70 10 72 20 82 18 78 30 88 40Z') +
    fill('#e2a58c', 'M3 55V30L24 28 40 36 60 38 72 48 90 50 92 55Z') +
    line('M12 38L34 42M30 48L56 47', ink, 3),
} satisfies Drawings

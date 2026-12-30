import {
  cream,
  fill,
  leaf,
  line,
  meadow,
  paleBark,
  palm,
  pine,
  sand,
  shade,
  trunk,
  water,
  ink,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  hosmer:
    fill(meadow, 'M3 55Q50 42 97 55Z') +
    pine(18, 52, 42) +
    pine(82, 52, 40) +
    trunk(66, 50, 4, 38, cream) +
    fill('#c8402f', 'M32 34Q34 22 46 22 54 24 54 32L64 40 50 40Q36 44 32 34Z') +
    line('M46 24Q56 22 58 30M42 40V48M30 48H56'),
  halemauu:
    fill(cream, 'M3 40Q14 30 26 36 38 26 50 36 64 26 74 34 88 28 97 38V55H3Z') +
    fill(leaf, 'M3 55V22L22 20 40 34 58 40 74 55Z') +
    line('M8 30L24 28 36 38 52 44 62 54', sand, 3) +
    fill('#a5533a', 'M66 30L76 10 88 8 97 24V34Z'),
  leleiwi:
    fill('#a5533a', 'M3 34L16 14 34 22 54 10 76 22 97 12V40H3Z') +
    fill(cream, 'M3 38Q16 28 30 36 46 28 60 36 78 28 97 38V48H3Z') +
    fill(shade, 'M3 55V46H97V55Z') +
    line('M14 46V34M34 46V34M54 46V34M74 46V34M90 46V34M8 36H95', ink, 3),
  kalahaku:
    fill('#c9663a', 'M3 55L16 32H28L42 55Z') +
    fill('#d9a441', 'M30 55L48 18H62L82 55Z') +
    fill('#8a4238', 'M62 55L74 34H86L97 55Z') +
    fill(
      ink,
      'M48 18Q55 24 62 18 55 14 48 18ZM16 32Q22 36 28 32 22 29 16 32ZM74 34Q80 38 86 34 80 31 74 34Z',
    ),
  paka:
    fill('#a5533a', 'M3 55Q22 20 52 14 80 22 97 55Z') +
    line('M20 54L44 44 34 36 56 28 50 20', sand, 3) +
    fill(shade, 'M56 20V11H64V7H72V14H78V24Z') +
    line('M64 11V17M56 16H78'),
  sands:
    fill('#a5533a', 'M3 55V12L30 18 50 34 97 44V55Z') +
    fill('#d9a441', 'M56 41L70 20H78L92 43Z') +
    line('M8 20L26 26 20 34 44 40 34 48 66 54', cream, 3),
  puu:
    fill('#8a4238', 'M3 55L36 22H66L97 55Z') +
    fill(cream, 'M34 12H68V24H34Z') +
    fill(ink, 'M30 12L40 5H62L72 12Z') +
    line('M45 12V24M57 12V24') +
    fill(cream, 'M3 55Q14 42 28 50 44 42 56 50 74 42 97 55Z'),
  silversword:
    fill('#a5533a', 'M3 55L20 34H34L50 50 66 30H80L97 55Z') +
    fill(
      '#c4d6d0',
      'M50 56L18 46 38 45 24 30 44 40 50 26 56 40 76 30 62 45 82 46Z',
    ) +
    fill('#b0567c', 'M50 5Q58 14 57 38H43Q42 14 50 5Z') +
    line('M46 20H54M45 28H55'),
  makahiku:
    fill(leaf, 'M3 55V10H36L40 55ZM97 55V10H64L60 55Z') +
    fill(shade, 'M34 10H66L62 46H38Z') +
    fill(cream, 'M44 10H56L55 46H45Z') +
    fill(water, 'M26 55Q50 38 74 55Z') +
    line(
      'M12 22Q20 16 28 22M72 24Q80 18 88 24M10 38Q18 32 28 38M72 40Q82 34 90 40',
      '#a9b858',
    ),
  bamboo:
    ['M12 55V6H20V55ZM30 55V6H38V55ZM62 55V6H70V55ZM80 55V6H88V55Z']
      .map((b) => fill('#a9b858', b))
      .join('') +
    line(
      'M12 20H20M12 38H20M30 14H38M30 32H38M62 18H70M62 36H70M80 14H88M80 32H88',
    ) +
    fill(paleBark, 'M34 57L46 32H54L66 57Z') +
    line('M39 49H61M43 41H57') +
    fill(
      leaf,
      'M38 16Q48 12 54 20 44 24 38 16ZM62 22Q54 20 50 28 58 32 62 22Z',
    ),
  waimoku:
    fill(shade, 'M8 55V8Q50 2 92 8V55Z') +
    fill(cream, 'M46 7H54L58 46H42ZM30 8H34L35 46H29Z') +
    fill(leaf, 'M3 55V30Q16 26 22 40L28 55ZM97 55V28Q82 26 78 40L70 55Z') +
    fill(water, 'M24 55Q46 40 74 55Z') +
    line('M66 14V30M74 12V24'),
  kuloa:
    fill(water, 'M3 22H97V55H3Z') +
    fill(ink, 'M3 55V34L26 32 40 42 60 44 66 55Z') +
    fill(meadow, 'M3 36V26Q18 22 30 32L26 35Z') +
    palm(18, 33, 16) +
    line('M58 32H76M70 42H90', cream),
} satisfies Drawings

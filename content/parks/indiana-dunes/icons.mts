import {
  cream,
  crown,
  fill,
  leaf,
  line,
  meadow,
  paleBark,
  pine,
  sand,
  trunk,
  water,
  wood,
  cactus,
  ink,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  westbeach:
    fill(sand, 'M3 55V44Q30 8 62 10 86 14 97 40V55Z') +
    fill(paleBark, 'M24 55L52 18H62L44 55Z') +
    line('M29 48H48M34 41H51M40 33H54M46 26H58') +
    line('M74 18L71 9M77 19L79 10M81 21L87 14', leaf, 3),
  miller:
    fill('#a9b858', 'M3 55V44Q50 36 97 44V55Z') +
    trunk(26, 50, 6, 22, wood) +
    crown(26, 30, 20, 20) +
    trunk(74, 48, 5, 20, wood) +
    crown(74, 30, 16, 17, meadow) +
    fill(water, 'M36 52Q52 44 66 52 52 57 36 52Z'),
  tolleston:
    fill(sand, 'M3 55V44Q26 26 50 38 76 24 97 42V55Z') +
    fill(
      cactus,
      'M22 48Q12 36 22 28 34 30 32 44 28 50 22 48ZM32 46Q34 32 44 34 50 42 42 49Z',
    ) +
    line('M72 48V16', leaf, 3) +
    fill('#7f78b8', 'M72 8L78 18 77 34H67L66 18Z') +
    line('M68 20H76M67 27H77M72 48L62 42M72 48L82 42'),
  portage:
    fill(water, 'M3 34H97V55H3Z') +
    fill(cream, 'M22 22H70V36H22Z') +
    fill('#b5482f', 'M14 22L30 10H78L82 22Z') +
    line('M34 22V36M46 22V36M58 22V36') +
    fill(paleBark, 'M3 36H97V42H3Z') +
    line('M14 42V52M38 42V52M62 42V52M86 42V52'),
  cowles:
    fill(water, 'M3 40H97V55H3Z') +
    line('M22 55V18M34 55V26M66 55V24M80 55V16', leaf, 3) +
    line('M22 20V10M34 28V19M66 26V17M80 18V8', wood, 7) +
    fill(meadow, 'M40 46Q50 40 60 46 50 52 40 46Z') +
    line('M22 44Q12 38 10 28M80 44Q90 38 92 28', leaf, 3),
  chellberg:
    fill(meadow, 'M3 55Q50 44 97 55Z') +
    fill('#b5482f', 'M20 52V26L30 12H58L70 26V52Z') +
    fill(cream, 'M36 52V34H54V52ZM36 34L54 52M54 34L36 52M40 18H50V25H40Z') +
    line('M76 52V32H92V52M76 42H92M84 32V52'),
  porter:
    fill(water, 'M3 26H97V42H3Z') +
    fill(sand, 'M3 55V42Q50 34 97 44V55Z') +
    fill('#d9774a', 'M30 28Q34 10 54 8 74 12 76 30Z') +
    line('M54 8L50 52') +
    line('M54 8Q44 16 44 28M54 8Q64 18 62 29'),
  glenwood:
    fill(sand, 'M3 55V44Q30 32 50 42 74 32 97 44V55Z') +
    trunk(18, 48, 5, 24, wood) +
    trunk(40, 45, 5, 24, wood) +
    trunk(62, 45, 5, 24, wood) +
    trunk(84, 48, 5, 24, wood) +
    crown(18, 28, 13, 18) +
    crown(40, 24, 14, 17, '#d9a441') +
    crown(62, 24, 14, 17) +
    crown(84, 28, 13, 18, '#c9663a'),
  duneridge:
    fill(sand, 'M3 55Q16 24 48 22 82 22 97 55Z') +
    pine(28, 34, 24) +
    pine(48, 28, 26) +
    pine(68, 32, 24) +
    fill(water, 'M10 55Q50 44 90 55Z'),
  marsh:
    fill('#a9b858', 'M3 40H97V55H3Z') +
    fill(water, 'M20 55Q34 42 58 44 84 46 80 55Z') +
    line('M46 50V32M52 50V32', wood) +
    fill('#8fb0c4', 'M30 30Q44 18 62 28L54 36 38 36Z') +
    line('M58 28Q68 24 62 14 60 8 68 8', ink, 6) +
    line('M58 28Q68 24 62 14 60 8 68 8', '#8fb0c4', 3) +
    fill('#d9a441', 'M68 6L82 10 68 11Z'),
  lakeview:
    fill(water, 'M3 18H97V46H3Z') +
    fill(sand, 'M3 55V46Q50 38 97 46V55Z') +
    fill(wood, 'M26 24L50 10 74 24Z') +
    line('M32 24V46M68 24V46', ink, 3) +
    fill(paleBark, 'M40 36H60V39H40ZM44 39L41 46M56 39L59 46'),
  baldy:
    fill(water, 'M3 40H36L20 55H3Z') +
    fill(sand, 'M10 55Q34 32 52 12 62 8 70 22 82 44 97 55Z') +
    fill('#c08d4f', 'M54 11Q62 8 70 22 82 44 97 55H58Q70 40 54 11Z') +
    line('M76 34V20M82 42V26M89 48V34', wood, 3) +
    line('M24 46Q34 42 40 34'),
} satisfies Drawings

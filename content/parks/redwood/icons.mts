import {
  cream,
  crown,
  fern,
  fill,
  leaf,
  line,
  meadow,
  paleBark,
  sand,
  shade,
  trunk,
  water,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  bigtree:
    crown(50, 18, 24, 13) +
    trunk(50, 54, 20, 40) +
    line('M42 22V44M57 20V46') +
    fern(16, 55, 0.8) +
    fern(84, 55, 0.8),
  prairie:
    trunk(20, 46, 7, 40) +
    trunk(80, 46, 7, 40) +
    trunk(38, 40, 5, 32, paleBark) +
    trunk(64, 40, 5, 32, paleBark) +
    fill('#a9b858', 'M3 40Q50 36 97 40V55H3Z') +
    fill(water, 'M46 39Q36 45 52 48 62 51 54 55H76Q78 47 62 44 52 42 56 39Z'),
  fern:
    fill(
      leaf,
      'M3 55V8H26Q36 22 30 36 28 46 36 55ZM97 55V8H74Q64 22 70 36 72 46 64 55Z',
    ) +
    fill(water, 'M42 55Q48 44 50 34 52 44 60 55Z') +
    line(
      'M8 16L16 20 24 16M8 28L16 32 25 28M8 40L16 44 25 40M76 16L84 20 92 16M75 28L84 32 92 28M75 40L84 44 92 40',
      '#a9b858',
    ),
  trillium:
    fill(shade, 'M22 55V20L36 14 64 14 78 20V55Z') +
    fill(cream, 'M42 14H58L56 30 62 36 60 48H40L42 36 38 30Z') +
    fill(water, 'M26 55Q50 42 74 55Z') +
    trunk(12, 55, 8, 46) +
    trunk(88, 55, 8, 46),
  ladybird:
    fill(meadow, 'M3 55Q50 38 97 55Z') +
    trunk(16, 50, 8, 44) +
    trunk(34, 46, 6, 38, paleBark) +
    trunk(66, 46, 6, 38, paleBark) +
    trunk(84, 50, 8, 44) +
    fill(cream, 'M40 55Q54 48 47 41H52Q62 48 62 55Z'),
  talltrees:
    crown(20, 14, 9, 8) +
    crown(40, 11, 10, 8) +
    crown(60, 12, 10, 8) +
    crown(80, 15, 9, 8) +
    trunk(20, 52, 6, 38) +
    trunk(40, 50, 7, 40) +
    trunk(60, 50, 7, 39) +
    trunk(80, 52, 6, 37) +
    fill(water, 'M3 55Q24 47 50 52 76 47 97 55Z'),
  klamath:
    fill(water, 'M3 28H97V55H3Z') +
    fill(
      meadow,
      'M3 55V24L20 18 40 26 46 38 30 55ZM97 55V20L80 14 66 22 70 34 88 44 76 55Z',
    ) +
    line('M50 34H62M46 42H60M42 49H62', cream),
  beach:
    fill(water, 'M3 24H97V48H3Z') +
    fill(shade, 'M66 32L70 18 78 13 86 20 90 32Z') +
    fill(sand, 'M3 55V34Q22 36 40 45 66 53 97 48V55Z') +
    line('M40 38Q48 34 56 38M14 28H28M44 28H56', cream) +
    fill(meadow, 'M3 34V16L16 20 26 38Z'),
  simpson:
    trunk(26, 52, 9, 46) +
    trunk(76, 52, 9, 46) +
    trunk(52, 44, 5, 36, paleBark) +
    fern(50, 56, 1) +
    fern(10, 56, 0.6) +
    fern(92, 56, 0.6),
  stout:
    trunk(24, 48, 9, 42) +
    trunk(50, 46, 8, 40) +
    trunk(76, 48, 9, 42) +
    fill(water, 'M3 55V48Q26 43 50 48 74 53 97 46V55Z') +
    line('M20 52H34M62 53H76', cream),
  titans:
    crown(32, 16, 18, 11) +
    crown(70, 18, 16, 11) +
    trunk(32, 46, 14, 30) +
    trunk(70, 46, 12, 28) +
    fill(sand, 'M3 46H97V52H3Z') +
    line(
      'M14 46V52M26 46V52M38 46V52M50 46V52M62 46V52M74 46V52M86 46V52M12 52V57M50 52V57M88 52V57',
    ),
} satisfies Drawings

import {
  cream,
  fill,
  ink,
  line,
  saguaro,
  sand,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  signal:
    fill('#8c5a48', 'M4 54L16 32 34 24 40 10 62 8 72 22 88 32 96 54Z') +
    line(
      'M50 30Q46 30 46 26 46 20 52 20 60 20 60 28 60 38 50 38 40 38 40 28M22 42V50M18 46H26M72 38L76 32 80 38 76 44Z',
      '#fef0cf',
    ),
  valleyview:
    fill('#a87f98', 'M3 40L22 24 38 32 58 16 74 30 97 38V48H3Z') +
    fill(sand, 'M3 55V44Q50 34 97 44V55Z') +
    saguaro(20, 54, 34) +
    saguaro(80, 54, 28, true, false) +
    saguaro(50, 50, 16, false, true),
  wasson:
    fill('#a87f98', 'M3 54L22 34 34 38 52 8 68 28 76 24 97 54Z') +
    fill('#6d5276', 'M52 8L68 28 76 24 97 54H62L57 32Z') +
    line('M30 50L42 42 38 34 50 26') +
    saguaro(14, 56, 20),
  discovery:
    fill(sand, 'M3 55V42Q50 32 97 42V55Z') +
    fill(cream, 'M34 55Q56 48 46 38H54Q70 46 62 55Z') +
    saguaro(20, 52, 38) +
    fill('#d69a5c', 'M72 26H92V38H72Z') +
    line('M77 38V50M87 38V50M76 30H88M76 34H84'),
  canyon:
    fill(
      '#b97f63',
      'M3 55V14L20 9 34 20 38 38 28 55ZM97 55V12L80 8 66 20 62 38 74 55Z',
    ) +
    fill(sand, 'M28 55L38 38H62L74 55Z') +
    line('M8 24L26 28M8 38L30 40M92 24L74 28M92 38L70 40') +
    saguaro(50, 46, 24),
  forest:
    fill('#a87f98', 'M3 36L26 20 44 30 66 16 97 36V44H3Z') +
    fill(sand, 'M3 55V38Q50 32 97 38V55Z') +
    fill(
      '#7a7f7c',
      'M36 55Q60 47 44 41 40 38 54 36H60Q50 39 58 42 78 48 68 55Z',
    ) +
    saguaro(18, 54, 38) +
    saguaro(86, 54, 32),
  homestead:
    fill(sand, 'M3 55V46Q50 38 97 46V55Z') +
    fill('#b9764a', 'M26 52V30H56V24H74V52Z') +
    line('M26 38H44M56 32H74M26 45H40M60 40H74') +
    fill(ink, 'M44 52V38H54V52Z') +
    saguaro(12, 54, 32, false, true) +
    saguaro(87, 54, 36),
  mica:
    fill('#a87f98', 'M3 40L18 28 32 33 50 14 66 26 80 22 97 40V46H3Z') +
    fill(sand, 'M3 55V42H97V55Z') +
    line('M12 49H24M70 50H86') +
    saguaro(36, 54, 28) +
    fill(
      '#5f9a5b',
      'M66 54Q58 44 66 40 74 44 66 54ZM72 42Q70 32 77 30 82 36 72 42ZM62 42Q54 36 58 30 66 32 62 42Z',
    ),
  ridge:
    fill('#b97f63', 'M3 55L20 40 34 34 48 20 66 14 80 24 97 28V55Z') +
    line(
      'M14 50L18 48.5M24 46.3L28 44.8M33 41.5L36 39M41 34.5L44 32M50 29.4L54 27.7M60 24.5L64 21.5',
      '#fef0cf',
    ) +
    fill(sand, 'M58 55Q60 42 72 42 84 44 82 55Z') +
    saguaro(88, 52, 34, true, false) +
    saguaro(30, 38, 18, false, true),
  ridgeview:
    fill('#6d5276', 'M20 38L44 18 54 24 66 8 78 20 97 38V46H20Z') +
    fill(sand, 'M3 55V44Q26 32 52 42 76 48 97 42V55Z') +
    saguaro(18, 52, 40) +
    saguaro(76, 54, 20, false, true),
} satisfies Drawings

import {
  brick,
  fill,
  ink,
  line,
  meadow,
  palm,
  sand,
  sea,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'fort-jefferson':
    sea(46) +
    fill(brick, 'M8 48V24H14V18H86V24H92V48Z') +
    fill(
      ink,
      'M18 42V34Q22 29 26 34V42ZM34 42V34Q38 29 42 34V42ZM58 42V34Q62 29 66 34V42ZM74 42V34Q78 29 82 34V42Z',
    ) +
    fill(ink, 'M70 18V8H78V18Z') +
    line('M8 26H92'),
  'garden-key':
    fill(water, 'M3 50Q10 20 50 18T97 50Q50 62 3 50Z') +
    fill(sand, 'M14 46Q22 28 50 26T86 46Q50 56 14 46Z') +
    fill(brick, 'M30 46L24 38 36 30H64L76 38 70 46Z') +
    fill(meadow, 'M36 42L33 38 40 34H60L67 38 64 42Z'),
  'w-garden-key-dinghy-beach':
    fill(water, 'M3 40V22Q50 16 97 22V46Z') +
    fill(sand, 'M3 55V40Q40 30 97 40V55Z') +
    fill(snow, 'M20 38L74 32Q72 46 62 48H34Q24 46 20 38Z') +
    line('M36 42L66 38M54 34L82 50', wood, 4),
  'loggerhead-key':
    sea(48) +
    fill(sand, 'M10 51Q50 34 90 51Z') +
    fill(snow, 'M42 44L45 16H55L58 44Z') +
    fill(ink, 'M43 28L44 16H56L57 28ZM45 16V9H55V16ZM43 9L50 3 57 9Z') +
    palm(22, 46, 20) +
    palm(78, 46, 24),
  'little-africa-patch-reef':
    fill(water, 'M3 10Q50 4 97 10V55H3Z') +
    fill('#d9679a', 'M14 52V38L8 30M14 40L20 28M14 52') +
    line('M18 53V34L10 24M18 40L26 28', '#d9679a', 5) +
    fill('#e9c34f', 'M40 28Q54 14 70 26L82 18V38L70 31Q54 42 40 28Z') +
    line('M50 26V26', ink, 4) +
    fill('#e59a6c', 'M56 54Q56 42 66 44 72 38 78 44 90 42 90 54Z'),
} satisfies Drawings

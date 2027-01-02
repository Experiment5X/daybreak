import {
  brick,
  cream,
  crown,
  fill,
  line,
  sea,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'birding-at-convoy-point':
    sea(44) +
    line('M44 44L46 54M52 44L50 54', wood, 3) +
    fill(
      snow,
      'M28 34Q40 26 54 30L58 20Q50 14 58 8 64 4 70 9L84 13 70 15Q62 16 66 24 68 40 50 45 38 45 28 34Z',
    ) +
    line('M36 35Q46 40 56 35'),
  'birding-at-elliott-key':
    sea(46) +
    line('M16 54Q22 40 18 24M30 54Q28 40 36 30M24 40L36 54', wood, 3.5) +
    crown(26, 32, 20, 22) +
    fill(
      wood,
      'M50 30Q60 20 70 24L74 15Q82 12 84 19L94 28 84 25Q84 38 70 42 56 42 50 30Z',
    ) +
    line('M68 42V50M74 41V50') +
    line('M58 50H88', wood, 4),
  'fowey-rocks-lighthouse':
    sea(46) +
    line(
      'M34 52L44 18M66 52L56 18M34 42H66M39 32H61M36 50L62 32M64 50L38 32',
      brick,
      3,
    ) +
    fill(snow, 'M40 32V24H60V32Z') +
    fill(brick, 'M44 18V8H56V18ZM42 8L50 3 58 8ZM40 20V17H60V20Z'),
  mandalay:
    fill(water, 'M3 8H97V55H3Z') +
    fill(wood, 'M12 34Q28 22 62 26L86 30 64 42Q30 46 12 34Z') +
    line('M30 28V41M42 26V42M54 26V42M18 34H80') +
    fill(
      '#e59a6c',
      'M6 54Q10 42 18 46 24 38 30 47 38 44 40 54ZM66 54Q68 44 76 46 84 40 92 54Z',
    ) +
    line('M70 12L82 16 70 20 74 16Z', cream),
} satisfies Drawings

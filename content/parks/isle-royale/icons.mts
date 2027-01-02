import {
  bark,
  brick,
  cream,
  deep,
  fill,
  ice,
  ink,
  leaf,
  line,
  meadow,
  pine,
  redrock,
  sea,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'rock-harbor-marina':
    fill(leaf, 'M3 38V24L10 14 17 24 24 12 32 24 40 16 48 28 56 38Z') +
    sea(38, deep) +
    line('M10 44H52M16 44V54M32 44V54M48 44V54', wood, 4.5) +
    fill(snow, 'M54 42H94L86 52H62Z') +
    line('M72 42V12', ink, 3) +
    fill(cream, 'M76 36V14L94 36ZM68 36V18L56 36Z'),
  'suzy-s-cave':
    fill(leaf, 'M6 18Q20 4 50 8 82 4 94 20L90 26H10Z') +
    fill(
      shade,
      'M4 54V24Q20 16 50 18 84 16 96 26V54H70Q72 32 50 30 30 32 30 54Z',
    ) +
    fill(water, 'M30 54Q50 42 70 54Z') +
    line('M12 34H24M10 44H22M78 32H90M80 44H92'),
  'rock-harbor-lighthouse':
    sea(46, deep) +
    fill(stone, 'M8 52L16 44H84L94 52Z') +
    fill(snow, 'M60 46L62 18H76L78 46Z') +
    fill(ink, 'M60 18V14H78V18ZM63 14V8L69 3 75 8V14Z') +
    fill(cream, 'M20 46V30H60V46Z') +
    fill(brick, 'M16 31L26 18H56L62 31Z') +
    line('M30 36V42M42 36V42'),
  'lookout-louise':
    fill(deep, 'M3 30H97V54H3Z') +
    fill(leaf, 'M40 36Q56 28 74 34L94 32V40Q66 46 40 36Z') +
    fill(stone, 'M3 55V26L22 22 34 30 38 44 46 55Z') +
    pine(12, 26, 20) +
    line('M58 48H80', ice),
  'windigo-marina':
    sea(42, deep) +
    fill(snow, 'M6 38H72L90 30 84 50H14Z') +
    fill(cream, 'M18 38V24H62V38Z') +
    fill(redrock, 'M30 24V12H40V24ZM6 44H87L84 50H14Z') +
    line('M26 30V33M36 30V33M46 30V33M56 30V33M84 32V18'),
  'grace-creek-overlook':
    fill(leaf, 'M3 38V22Q20 12 38 22 60 10 76 20L97 18V38Z') +
    fill(meadow, 'M3 55V34Q50 28 97 34V55Z') +
    line('M44 32Q24 38 46 42T56 55', water, 6) +
    fill(
      wood,
      'M62 52V38L58 32 62 24 74 24 78 30 92 32 94 38V52H89V42H70V52Z',
    ) +
    fill(
      bark,
      'M62 26Q50 24 50 12L56 16 62 10 66 18 74 12 78 20 84 18Q80 28 72 28Z',
    ),
  'mount-franklin':
    fill(deep, 'M3 42H97V55H3Z') +
    fill(leaf, 'M3 48Q24 24 50 20 76 24 97 46V50H3Z') +
    line('M42 22L46 4M58 22L54 4M44 14H56M43 19L56 8M57 19L44 8', ink, 3) +
    fill(cream, 'M42 8V3H58V8Z') +
    fill(stone, 'M34 30L44 24H58L68 30 60 34H42Z'),
} satisfies Drawings

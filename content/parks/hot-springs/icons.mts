import {
  brick,
  broadleaf,
  cactus,
  cream,
  fill,
  ink,
  land,
  leaf,
  line,
  pine,
  redrock,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'grand-promenade':
    land(46) +
    fill(brick, 'M34 55L44 24H56L66 55Z') +
    line('M42 32H58M40 40H60M37 48H63', cream) +
    broadleaf(16, 50, 42) +
    broadleaf(84, 50, 42) +
    line('M32 46V30M68 46V30') +
    fill('#e9c34f', 'M28 30V22H36V30ZM64 30V22H72V30Z'),
  'hot-springs-mountain-tower':
    fill(leaf, 'M3 55Q24 36 50 40T97 55Z') +
    fill(stone, 'M44 46V16H56V46Z') +
    fill(cream, 'M34 20V8H66V20Z') +
    line('M34 14H66M50 8V3M44 26L56 32M44 36L56 42'),
  'hot-water-cascade':
    fill(shade, 'M8 52V22L24 10H76L92 22V52Z') +
    line(
      'M34 12Q30 24 36 32T32 48M50 12Q46 24 52 32T48 48M66 12Q62 24 68 32T64 48',
      water,
      6,
    ) +
    fill(water, 'M8 55Q50 42 92 55Z') +
    line('M16 10Q12 6 16 3M84 10Q80 6 84 3', stone, 3),
  'buckstaff-bathhouse':
    fill(shade, 'M8 52V16H92V52Z') +
    fill('#5f8fa8', 'M12 28H34V20H12ZM66 28H88V20H66Z') +
    line('M8 16H92') +
    line('M18 52V32M30 52V32M42 52V32M58 52V32M70 52V32M82 52V32', snow, 5) +
    line('M6 31H94M46 52V36H54V52M6 52H94'),
  'quapaw-bathhouse':
    fill(cream, 'M6 52V28H94V52Z') +
    fill(redrock, 'M4 30L10 22H90L96 30Z') +
    fill('#e9c34f', 'M34 22Q34 6 50 4 66 6 66 22Z') +
    line('M42 20Q40 10 50 4 60 10 58 20M35 14H65M50 4V2') +
    fill(
      ink,
      'M14 52V42Q20 34 26 42V52ZM44 52V42Q50 34 56 42V52ZM74 52V42Q80 34 86 42V52Z',
    ),
  'goat-rock-view-point':
    fill(leaf, 'M3 50Q24 30 50 36T97 30V55H3Z') +
    fill(stone, 'M10 52L14 30 26 26 30 14 46 8 58 18 56 30 68 36 72 52Z') +
    line('M30 16L34 30 26 40M56 30L44 34 48 46') +
    pine(86, 54, 26),
  'arlington-lawn':
    land(44, cactus) +
    fill(cream, 'M28 32V12H72V32ZM22 32V6H32V32ZM68 32V6H78V32Z') +
    line('M40 20V24M50 20V24M60 20V24') +
    fill(
      leaf,
      'M3 40Q6 24 18 30 26 24 32 34 50 28 68 34 76 24 84 30 96 26 97 40Z',
    ) +
    line('M26 50H46M58 48H76', wood, 4),
} satisfies Drawings

import {
  brick,
  cactus,
  cream,
  fill,
  ink,
  land,
  leaf,
  line,
  paleBark,
  pine,
  redrock,
  rock,
  sand,
  snow,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'prairie-vista-nature-trail':
    land(40, '#d9c060') +
    fill(
      wood,
      'M14 46Q12 26 30 20 44 12 56 24L76 28 84 36 82 46 72 46 68 42 46 40V52H40V42H26V52H18Z',
    ) +
    fill(ink, 'M62 46Q54 30 66 26 82 24 86 38 84 48 74 48Z') +
    line('M68 27Q66 20 72 18', cream, 4),
  'rankin-ridge-nature-trail':
    fill(leaf, 'M3 55Q30 32 50 30T97 55Z') +
    line('M40 38L44 14M62 38L58 14M42 28L60 36M60 28L42 36', ink, 3) +
    fill(snow, 'M38 18V8H64V18Z') +
    fill(brick, 'M34 9L51 2 68 9Z') +
    pine(20, 54, 24) +
    pine(82, 54, 24),
  'wind-cave-canyon-trail':
    fill(rock, 'M3 54V16L22 10 36 18 42 54ZM97 54V12L78 8 64 20 58 54Z') +
    line('M8 26H32M10 38H36M68 28H92M66 42H92') +
    fill(sand, 'M42 54L46 34H54L58 54Z') +
    fill(ink, 'M36 28L44 12 50 18 56 12 64 28 56 24 50 30 44 24Z'),
  'elk-mountain-nature-trail':
    land(44, '#d9c060') +
    pine(12, 50, 38) +
    pine(27, 48, 30) +
    fill(
      paleBark,
      'M44 32H68L72 22 82 20 88 25 80 29 76 38V52H71V40H52V52H47Z',
    ) +
    line('M76 20L66 8M80 20L88 6M70 13L62 14M85 12L94 12', wood, 3.5),
  'lookout-point-trail':
    fill(cactus, 'M3 54V40Q22 22 40 32 64 14 97 30V54Z') +
    fill('#d9c060', 'M3 55V46Q30 34 56 44T97 42V55Z') +
    line('M18 54Q36 46 50 38T70 24', cream, 4) +
    fill(redrock, 'M72 24V8L88 13 75 18V24Z') +
    line('M72 24V8'),
} satisfies Drawings

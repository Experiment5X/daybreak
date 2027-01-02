import {
  brick,
  broadleaf,
  cactus,
  deep,
  fill,
  ice,
  ink,
  land,
  leaf,
  line,
  paleBark,
  rock,
  shade,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'historic-entrance-of-mammoth-cave':
    fill(leaf, 'M3 54V16Q24 4 50 8T97 16V54Z') +
    fill(ink, 'M18 50Q20 20 50 18T82 50Z') +
    fill(stone, 'M34 54L42 30H58L66 54Z') +
    line('M40 36H60M38 42H62M36 48H64') +
    line('M28 24Q32 14 28 8', water, 4),
  'cave-tours':
    fill('#5d5650', 'M4 54V10Q50 0 96 10V54Z') +
    fill(shade, 'M4 54V44Q50 36 96 44V54Z') +
    line('M34 22Q34 12 44 12T54 22', ink, 3) +
    fill(brick, 'M32 22H56V27H32Z') +
    fill('#e9c34f', 'M35 27H53L56 42H32Z') +
    fill(brick, 'M30 42H58V48H30Z') +
    fill(rock, 'M70 11L75 30 80 11ZM84 11L88 24 92 12ZM10 13L14 28 19 12Z'),
  'green-river-bluffs-overlook':
    fill(leaf, 'M3 30Q20 16 44 24 70 12 97 24V44H3Z') +
    fill(cactus, 'M3 55V38Q50 32 97 38V55Z') +
    line('M97 42Q70 40 64 48T40 55', cactus, 8) +
    line('M95 42Q70 40 62 48T44 53', deep, 7) +
    fill(rock, 'M3 55V22H30L34 36 40 55Z') +
    line('M8 32H26M8 42H30'),
  'mammoth-cave-historic-train':
    line('M4 54H96') +
    fill(brick, 'M58 46V16H88V46Z') +
    fill(ink, 'M54 16L60 9H86L92 16Z') +
    fill(ice, 'M65 32V22H81V32Z') +
    fill(leaf, 'M14 46V26H58V46Z') +
    fill(ink, 'M20 26L17 10H31L28 26ZM40 26V18H48V26Z') +
    fill(
      stone,
      'M20 50Q20 42 28 42T36 50 28 55 20 50ZM42 50Q42 42 50 42T58 50 50 55 42 50ZM68 50Q68 42 76 42T84 50 76 55 68 50ZM14 46L4 54H16Z',
    ),
  'take-a-ridge-top-walk-to-sunset-point':
    fill('#e59a6c', 'M3 34V14Q50 4 97 14V34Z') +
    fill('#f3c66b', 'M3 34Q50 14 97 34Z') +
    fill(leaf, 'M3 55V36Q26 28 50 34T97 32V55Z') +
    fill(paleBark, 'M8 55Q50 50 62 38H70Q66 50 34 55Z') +
    broadleaf(86, 42, 32),
  'old-guide-s-cemetery':
    land(46) +
    fill(
      stone,
      'M14 50V34Q20 24 28 34V50ZM40 52V26Q50 14 60 26V52ZM72 50V34Q78 24 86 34V50Z',
    ) +
    line('M50 26V40M45 31H55') +
    line('M6 20Q20 8 36 12M20 12L16 5M28 11L30 4', wood, 3.5),
} satisfies Drawings

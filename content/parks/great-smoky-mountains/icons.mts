import {
  bark,
  fill,
  ink,
  land,
  leaf,
  line,
  meadow,
  picnicTable,
  pine,
  sand,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'cades-cove-overlook':
    fill('#7d9db0', 'M3 26Q20 8 36 18 54 4 72 16 86 10 97 20V34H3Z') +
    fill('#5b8294', 'M3 36V26Q26 18 48 26T97 26V38Z') +
    fill(meadow, 'M3 55V36Q50 28 97 36V55Z') +
    line(
      'M6 48H94M14 52V42M34 52V42M54 52V42M74 52V42M92 52V42M6 44H94',
      wood,
      3,
    ),
  'kuwohi-observation-tower':
    fill('#7d9db0', 'M3 54V42Q30 32 50 38T97 38V54Z') +
    line('M66 50V18', stone, 7) +
    line('M6 48Q22 30 40 30 54 30 64 24', stone, 6) +
    fill(stone, 'M50 16Q66 24 82 16L80 24Q66 30 52 24Z') +
    fill(shade, 'M52 8H80L84 13H48Z') +
    line('M56 18V13M76 18V13') +
    pine(20, 55, 22) +
    pine(90, 55, 26),
  'cataract-falls':
    fill(leaf, 'M3 54V18Q14 6 28 12 50 2 72 12 88 6 97 18V54Z') +
    fill(shade, 'M30 54L34 14H64L72 54Z') +
    line('M48 12L44 22 54 28 46 38 56 44 50 54', snow, 7) +
    line('M20 20V44M82 20V44', wood, 4),
  'cable-mill-historic-area':
    land(48) +
    fill(bark, 'M34 52V26H86V52Z') +
    fill(shade, 'M28 28L42 12H78L92 28Z') +
    fill(
      wood,
      'M6 38Q6 22 22 22T38 38 22 54 6 38ZM13 38Q13 46 22 46T31 38 22 30 13 38Z',
    ) +
    line('M22 22V54M6 38H38M11 27L33 49M33 27L11 49') +
    line('M3 18H30', water, 4) +
    fill(ink, 'M58 52V38H68V52Z'),
  'john-oliver-place':
    land(48) +
    fill(wood, 'M28 52V28H76V52Z') +
    line('M28 34H76M28 40H76M28 46H76', sand) +
    fill(shade, 'M22 30L34 14H70L82 30Z') +
    fill(stone, 'M76 52V10H86V52Z') +
    fill(ink, 'M46 52V38H56V52Z') +
    line('M6 52L20 44M6 44L20 52', wood, 3.5),
  'alum-cave-bluffs':
    fill('#b98f4e', 'M3 54V10L40 6 92 14 88 24 70 30 52 38 44 54Z') +
    line('M12 20L74 22M10 32L52 32M10 44L40 44') +
    fill(shade, 'M44 54L52 46H97V54Z') +
    pine(84, 47, 18) +
    line('M58 46V46', ink, 5),
  'cades-cove-picnic-area':
    fill(leaf, 'M3 30Q6 8 30 14 46 2 62 12 88 6 97 28L86 34H14Z') +
    line('M16 50V30M84 50V30', wood, 6) +
    land(50) +
    picnicTable(44, 52, 36) +
    line('M72 52V40', ink, 3) +
    fill(ink, 'M65 34H79V41H65Z'),
} satisfies Drawings

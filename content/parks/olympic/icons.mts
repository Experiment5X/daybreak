import {
  bark,
  cactus,
  fern,
  fill,
  ink,
  land,
  leaf,
  line,
  paleBark,
  sand,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'hall-of-mosses':
    fill(
      wood,
      'M10 54Q18 44 16 6H28Q28 44 36 54ZM66 54Q74 44 74 6H86Q86 44 94 54Z',
    ) +
    line('M22 16Q50 2 80 16', wood, 7) +
    fill(
      cactus,
      'M22 12Q50 0 80 12V22L74 34 68 18 60 30 54 14 46 32 40 15 34 28 28 18 24 34Z',
    ) +
    fern(50, 54, 1),
  'cirque-rim-overlook':
    fill('#5d6a70', 'M3 40L16 18 26 28 38 8 50 24 62 12 76 30 86 20 97 40Z') +
    fill(snow, 'M32 18L38 8 46 19 38 24ZM57 17L62 12 70 22 62 25Z') +
    fill(cactus, 'M3 55V34Q50 58 97 34V55Z') +
    line('M12 46Q50 62 88 46', sand, 4),
  'beach-4':
    fill(water, 'M3 46V26H97V46Z') +
    fill(shade, 'M3 55Q50 36 97 48V55Z') +
    fill(stone, 'M14 40L18 18 26 12 34 22 36 40ZM72 36L76 24 84 20 90 36Z') +
    line('M24 12V6M20 9L24 4 28 9', leaf, 4) +
    line('M40 51L76 46M52 54L88 52', paleBark, 5) +
    line('M44 32H64', snow),
  'big-cedar-tree':
    land(50) +
    fill(
      bark,
      'M24 54Q36 44 36 22L30 8 40 14 48 4 54 14 64 8 62 24Q64 44 80 54Z',
    ) +
    fill(ink, 'M44 54Q44 36 50 32 58 38 58 54Z') +
    line('M42 20V34M56 18V28') +
    fill(leaf, 'M62 20Q76 8 86 16 82 26 62 24ZM36 24Q22 12 12 20 16 30 36 28Z'),
  'ancient-groves-main-trailhead':
    fill(leaf, 'M3 18Q10 4 26 8 40 2 54 8 76 2 97 16V24H3Z') +
    line('M16 52V12M34 46V12M68 46V12M86 52V12', wood, 7) +
    land(48) +
    line('M44 55Q62 50 50 44', sand, 6) +
    fern(28, 54, 0.6) +
    fern(74, 54, 0.6),
} satisfies Drawings

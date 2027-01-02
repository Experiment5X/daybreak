import {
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
  sand,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'bryce-point':
    fill(snow, 'M3 40V16Q40 8 97 14V34Z') +
    fill(
      '#e5814f',
      'M3 54L8 30 14 34 18 24 24 32 30 22 36 32 42 24 48 34 54 22 60 32 66 22 74 32 80 24 86 34 92 28 97 54Z',
    ) +
    line('M12 42H24M30 40H42M52 40H64M72 42H86M8 48H92', cream),
  'inspiration-point':
    fill(
      '#e5814f',
      'M6 54V34L10 26 15 34V54ZM20 54V26L25 16 31 26V54ZM36 54V20L42 8 48 20V54ZM53 54V24L59 12 65 24V54ZM70 54V30L75 20 80 30V54ZM85 54V36L89 28 94 36V54Z',
    ) + line('M20 36H31M36 30H48M36 42H48M53 34H65M53 45H65M70 40H80', cream),
  'fairyland-point':
    land(48, '#e5814f') +
    fill(
      paleBark,
      'M22 52L26 40 20 34 26 28 22 20 30 14 38 20 34 28 40 34 35 40 40 52Z',
    ) +
    fill(
      redrock,
      'M56 52L60 42 52 34 60 26 54 16 64 6 76 14 70 26 78 34 70 42 76 52Z',
    ) +
    line('M22 34H38M55 34H76M57 17H74', cream) +
    pine(90, 52, 18),
  'natural-bridge':
    fill(
      '#e5814f',
      'M4 54V12L20 7 50 10 82 6 96 14V54H76Q78 26 54 24 32 26 30 54Z',
    ) +
    pine(53, 54, 22) +
    line('M8 20H92M10 36H26M80 36H92', cream),
  'mossy-cave':
    fill('#e5814f', 'M3 54V18L24 8 60 10 97 22V54Z') +
    fill(ink, 'M12 50Q14 24 38 24 60 26 62 50Z') +
    fill(
      cactus,
      'M12 38Q16 22 38 22 58 24 62 40L54 34 50 40 42 32 36 42 30 32 22 40 20 34Z',
    ) +
    line('M78 20V50', water, 7) +
    line('M12 51H94', water, 5),
  'bristlecone-loop-trailhead':
    land(48, sand) +
    fill(
      wood,
      'M42 53Q50 42 42 30L28 20 32 17 45 26 46 10 51 10 52 26 68 12 71 16 56 32Q58 44 64 53Z',
    ) +
    fill(
      leaf,
      'M14 20Q16 10 28 12 36 16 30 23 20 26 14 20ZM62 12Q68 2 80 8 86 16 76 20 66 20 62 12Z',
    ) +
    line('M50 34Q54 42 52 50'),
} satisfies Drawings

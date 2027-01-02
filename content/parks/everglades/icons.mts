import {
  brick,
  cactus,
  cream,
  crown,
  fill,
  ink,
  land,
  leaf,
  line,
  meadow,
  paleBark,
  redrock,
  sand,
  sea,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'anhinga-trail':
    sea(48) +
    line('M14 50H86', wood, 5) +
    fill(
      ink,
      'M46 48L48 34Q46 26 52 20 58 12 50 8L36 10 50 4Q64 4 62 16 58 24 62 34L60 50Z',
    ) +
    fill(
      '#3d5750',
      'M48 30Q24 12 10 24L18 28 14 34 24 35 22 42 34 41 48 42ZM60 30Q78 12 92 24L84 28 88 34 78 35 80 42 68 41 60 42Z',
    ),
  'gumbo-limbo-trail':
    land(48) +
    crown(50, 22, 42, 17) +
    fill(
      redrock,
      'M36 53Q46 44 44 32L28 18 34 15 48 26 52 12 58 13 56 28 72 16 76 20 58 36Q58 46 68 53Z',
    ) +
    line('M48 40Q52 36 54 42M50 48H56', cream),
  'mahogany-hammock':
    fill(meadow, 'M3 54V44H97V54Z') +
    fill(
      leaf,
      'M12 44Q6 30 20 28 20 14 36 16 44 4 58 12 74 6 78 20 92 22 88 34 92 40 86 44Z',
    ) +
    line('M28 44V30M44 44V22M58 44V26M74 44V30', wood, 4) +
    line('M3 50H97', paleBark, 5),
  'pa-hay-okee':
    fill(sand, 'M3 55V34H97V55Z') +
    line(
      'M8 50L12 36M18 52L20 38M28 50L26 36M76 52L72 38M84 50L86 36M92 52L90 38',
      cactus,
      3.5,
    ) +
    line('M36 53V22M64 53V22M30 38H70M36 28H64', wood, 4) +
    fill(shade, 'M28 22L50 10 72 22Z'),
  'flamingo-marina':
    sea(44) +
    line('M6 42H40M12 42V54M30 42V54', wood, 4) +
    fill(snow, 'M40 40H92L84 51H48Z') +
    fill(redrock, 'M54 40V28H74V40Z') +
    line('M64 28V12M64 14L84 26M64 14L44 28'),
  'shark-valley-observation-tower':
    fill(cactus, 'M3 55V46Q50 40 97 46V55Z') +
    line('M50 52V16', stone, 9) +
    fill(cream, 'M34 20V10H66V20Z') +
    line(
      'M34 14H66M10 50Q26 48 32 40 38 24 78 28 92 32 82 40 70 44 56 40',
      stone,
      4.5,
    ) +
    line('M44 20V10M56 20V10'),
  'eco-pond':
    fill(cactus, 'M3 54V34Q50 24 97 34V54Z') +
    fill(water, 'M10 46Q24 36 50 37T90 46Q50 58 10 46Z') +
    fill(
      '#ef9aa6',
      'M30 30Q40 18 56 24 60 16 54 10 56 4 64 8 70 20 62 32 48 40 30 30Z',
    ) +
    line('M64 8L74 12 73 18', '#ef9aa6', 4) +
    line('M46 36V48M54 35V47', brick, 3),
} satisfies Drawings

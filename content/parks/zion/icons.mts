import {
  brick,
  broadleaf,
  cactus,
  cream,
  fill,
  haze,
  ink,
  land,
  leaf,
  line,
  meadow,
  paleBark,
  picnicTable,
  pine,
  redrock,
  rock,
  sand,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'court-of-the-patriarchs':
    fill(
      paleBark,
      'M4 54L8 26 18 12 30 20 34 54ZM30 54L36 20 50 6 62 18 66 54ZM62 54L70 24 82 12 92 26 96 54Z',
    ) +
    fill(
      snow,
      'M12 21L18 12 27 18 18 24ZM40 16L50 6 59 15 50 22ZM75 19L82 12 89 22 82 25Z',
    ) +
    line('M20 32V46M50 30V46M80 32V46', redrock, 3.5),
  'temple-of-sinawava':
    fill(
      redrock,
      'M3 54V6H30Q24 20 36 30 32 42 42 54ZM97 54V6H66Q74 20 60 30 66 42 56 54Z',
    ) +
    line('M14 12V44M24 24V46M78 24V46M88 12V44', brick, 3.5) +
    fill(water, 'M30 55Q44 44 48 30H52Q54 44 70 55Z'),
  'the-zion-grotto':
    fill(redrock, 'M3 48V10L30 5 68 9 97 6V48Z') +
    fill(brick, 'M10 46Q12 22 34 20T60 46Z') +
    fill(cactus, 'M12 34Q20 20 34 20T58 34L50 30 44 38 36 30 28 38 22 30Z') +
    fill(meadow, 'M3 55V46H97V55Z') +
    broadleaf(80, 52, 38, cactus) +
    picnicTable(40, 54, 22),
  'big-bend':
    fill(redrock, 'M3 30V12L20 6 40 14 46 6 62 10 78 4 97 14V30Z') +
    fill(meadow, 'M3 55V28H97V55Z') +
    line('M97 34H46Q22 36 26 44 30 51 50 50H97', ink, 11) +
    line('M97 34H46Q22 36 26 44 30 51 50 50H97', water, 7),
  'the-zion-lodge':
    fill(redrock, 'M3 48V16L18 8 36 16 52 6 74 14 97 8V48Z') +
    land(50) +
    fill(wood, 'M12 52V34H88V52Z') +
    fill(leaf, 'M8 36L20 24H80L92 36Z') +
    line('M38 52V32M46 52V32M54 52V32M62 52V32', cream, 4) +
    fill(leaf, 'M32 32L50 18 68 32Z') +
    line('M18 42H28M72 42H82', cream, 4),
  'zion-human-history-museum':
    fill(redrock, 'M3 46V20L24 10 44 16 64 6 82 12 97 8V46Z') +
    land(48, sand) +
    fill(rock, 'M14 52V34H86V52Z') +
    line('M10 33H90', wood, 5) +
    fill(brick, 'M40 42Q36 30 46 26V20H54V26Q64 30 60 42 56 50 50 50T40 42Z') +
    line('M41 36L46 32 50 36 54 32 59 36', cream, 3),
  'lava-point-overlook':
    fill(haze, 'M3 32L20 22 36 26 54 14H68L74 24 97 20V34H3Z') +
    fill(paleBark, 'M3 44V32Q50 28 97 32V44Z') +
    fill('#3f4547', 'M3 55V42L16 36 30 40 40 48 58 44 72 50 97 46V55Z') +
    pine(14, 38, 28) +
    line('M50 38H84', cream),
} satisfies Drawings

import {
  cactus,
  cream,
  crown,
  fill,
  ink,
  land,
  line,
  meadow,
  paleBark,
  redrock,
  rock,
  shade,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'painted-canyon-overlook':
    fill(rock, 'M3 54L16 24 26 32 38 14 52 30 64 18 78 32 88 24 97 54Z') +
    line('M14 32Q38 24 60 32T88 32', redrock, 4.5) +
    line('M10 41Q34 34 56 42T92 40', '#8ea3bd', 4.5) +
    line('M7 49Q34 43 60 50T94 48', '#e9c34f', 4),
  'boicourt-overlook':
    fill(rock, 'M3 52L14 22H40L54 52ZM50 52L62 30H84L97 52Z') +
    fill(cactus, 'M14 22Q27 10 40 22L42 27H12ZM62 30Q73 20 84 30L86 34H60Z') +
    line('M10 34H45M7 43H49M58 42H91', redrock, 3.5) +
    fill(meadow, 'M3 55V48Q50 42 97 48V55Z'),
  'buck-hill':
    fill(cactus, 'M3 54Q30 46 50 28 70 46 97 54Z') +
    fill(
      paleBark,
      'M36 30V22Q38 16 46 16H56L60 8 66 6 72 10 66 14 64 24V36H60V26H44V36H40Z',
    ) +
    line('M62 8L58 2M66 7L70 1', wood, 3),
  'prairie-dog-colony-pulloff':
    land(50, '#d9c060') +
    fill(shade, 'M18 52Q24 38 44 40T74 52Z') +
    fill(paleBark, 'M34 44Q28 28 36 20 34 8 46 8 58 10 54 20 60 30 56 44Z') +
    fill(cream, 'M42 42Q38 30 46 26 52 32 50 42Z') +
    line('M48 14V14', ink, 4) +
    line('M46 28L54 26') +
    fill(paleBark, 'M78 52Q76 42 84 40 92 42 90 52Z'),
  'wind-canyon':
    fill(
      paleBark,
      'M3 54V20Q20 8 36 16 30 26 42 32 34 42 46 54ZM97 54V26Q86 16 72 22 76 32 64 38 70 46 62 54Z',
    ) +
    line(
      'M12 24Q24 20 30 26M10 36Q24 30 34 38M10 46Q24 42 36 48M78 30H90M74 42H90',
    ) +
    line('M40 12H68Q78 10 74 4M46 20H62', stone, 4),
  'river-bend-overlook':
    fill(rock, 'M3 54V40Q30 32 97 38V54Z') +
    line('M60 50Q96 52 94 44T70 40', water, 5) +
    fill(stone, 'M14 46V24H22V46ZM50 46V24H58V46ZM14 46V38H58V46Z') +
    fill(wood, 'M6 26L20 12H52L66 26Z'),
  'oxbow-overlook':
    fill(cactus, 'M3 54V20Q50 10 97 20V54Z') +
    line('M8 22Q36 24 30 36 24 50 50 50T70 36Q64 24 92 22', ink, 11) +
    line('M8 22Q36 24 30 36 24 50 50 50T70 36Q64 24 92 22', water, 7) +
    crown(50, 38, 9, 13, '#e9c34f') +
    crown(14, 46, 9, 12) +
    crown(86, 46, 9, 12),
} satisfies Drawings

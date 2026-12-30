import {
  cream,
  fill,
  leaf,
  line,
  paleBark,
  sand,
  wood,
  ink,
  type Drawings,
} from '../../../src/shapes.mts'
const white = '#fffaf0'
const dusk = '#c9c3d6'
export default {
  dunelife:
    fill(white, 'M3 55V40Q26 22 50 36 74 46 97 34V55Z') +
    fill(paleBark, 'M36 48L34 28 40 16 45 26H55L60 16 66 28 64 48 50 54Z') +
    fill(cream, 'M40 40L50 54 60 40 50 44Z') +
    line('M42 34H45M55 34H58', ink, 3),
  playa:
    fill(dusk, 'M3 28L20 14 34 24 52 10 70 24 84 16 97 28Z') +
    fill(sand, 'M3 28H97V55H3Z') +
    line(
      'M18 28L26 40 12 55M26 40L48 38 56 28M48 38L54 55M48 38L74 42 82 28M74 42L80 55M74 42L97 44',
    ),
  interdune:
    fill(white, 'M3 42Q24 14 50 30 74 14 97 36V55H3Z') +
    fill(paleBark, 'M30 55L44 36H56L70 55Z') +
    line('M34 50H66M39 43H61M30 55V44L44 27V36M70 55V44L56 27V36'),
  heart:
    fill(dusk, 'M3 34L18 18 32 28 48 12 66 28 80 18 97 34Z') +
    fill(white, 'M3 55V38Q22 24 44 36 70 20 97 40V55Z') +
    fill(dusk, 'M44 36Q58 30 70 28 64 40 78 55H54Q56 44 44 36Z'),
  roadrunner:
    fill(white, 'M3 55V42Q50 24 97 42V55Z') +
    fill('#b5482f', 'M26 40Q22 12 62 8L78 14Q46 16 44 40Z') +
    line('M72 15V44') +
    fill(paleBark, 'M46 40H68V44H46ZM50 44L46 52M64 44L68 52'),
  yucca:
    fill(white, 'M3 55Q24 38 50 46 76 36 97 52V55Z') +
    line('M50 48V10', wood, 4) +
    fill(cream, 'M50 4Q60 10 58 20 58 26 50 28 42 26 42 20 40 10 50 4Z') +
    fill(leaf, 'M50 50L20 40 42 42 26 26 47 39 50 26 53 39 74 26 58 42 80 40Z'),
  backcountry:
    fill(white, 'M3 55V38Q28 16 52 34 76 46 97 28V55Z') +
    fill('#d9774a', 'M30 52L48 26 66 52Z') +
    fill(ink, 'M42 52L48 38 54 52Z') +
    line('M48 26L45 21M48 26L51 21'),
  amphitheater:
    fill(white, 'M3 40Q26 12 50 26 74 12 97 38V55H3Z') +
    fill(cream, 'M34 14H66V34H34Z') +
    line('M40 34V42M60 34V42') +
    line('M16 46H84M10 53H90', wood, 4),
  alkali:
    fill(dusk, 'M3 26L22 10 38 20 58 6 76 20 97 12V32H3Z') +
    fill(white, 'M3 55V30Q30 24 46 34 70 46 97 30V55Z') +
    line('M12 44Q30 36 46 46M58 50Q76 48 92 40') +
    line('M50 40V22', wood, 3) +
    fill('#b5482f', 'M50 14L56 21 50 28 44 21Z'),
} satisfies Drawings

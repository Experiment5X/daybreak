import {
  bark,
  cactus,
  cream,
  fill,
  haze,
  ink,
  land,
  leaf,
  line,
  paleBark,
  pine,
  redrock,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'brooks-camp':
    fill(haze, 'M3 34L26 12 44 26 64 10 97 34V40H3Z') +
    land(42) +
    fill('#e9c34f', 'M16 53L38 20 60 53Z') +
    fill(ink, 'M32 53L38 36 44 53Z') +
    line('M38 20L35 15M38 20L41 15') +
    pine(76, 52, 34) +
    pine(90, 53, 26),
  'brooks-falls-platform':
    fill(snow, 'M3 40H46V54H3Z') +
    line('M12 42V52M22 42V52M32 42V52M42 42V52', water, 4) +
    fill(
      wood,
      'M6 40V30Q8 18 22 18H42Q46 8 58 8L61 4 65 9Q74 13 74 20L66 24Q60 27 56 30V40H47V32H24V40Z',
    ) +
    fill(redrock, 'M72 28Q80 20 90 26L97 20V34L90 30Q80 36 72 28Z') +
    fill(water, 'M46 55V50Q72 44 97 50V55Z') +
    line('M62 15V15', cream, 3.5),
  'brooks-camp-cultural-site':
    land(46) +
    fill(cactus, 'M12 52Q16 22 46 18 76 20 84 52Z') +
    fill(wood, 'M40 52V32H58V52Z') +
    fill(ink, 'M44 52V37H54V52Z') +
    line('M44 18L48 10M52 18L48 10M30 28L36 32M66 26L62 32'),
  'brooks-lodge':
    land(50) +
    pine(12, 52, 44) +
    pine(90, 52, 42) +
    fill(bark, 'M22 52V32H80V52Z') +
    fill(leaf, 'M16 34L36 14H66L86 34Z') +
    line('M22 38H80M22 45H80') +
    fill(ink, 'M46 52V38H56V52Z') +
    fill(stone, 'M64 20V6H72V24Z'),
  'the-riffles-platform':
    fill(water, 'M3 44H97V55H3Z') +
    line('M8 49L16 47 24 50 34 47M60 50L70 47 80 50 92 47', snow, 3.5) +
    line('M22 52V22M78 52V22M50 52V34M22 46L50 34 78 46', wood, 4) +
    fill(paleBark, 'M12 30H88V36H12Z') +
    line('M14 30V18H86V30M32 18V30M50 18V30M68 18V30', wood, 3.5),
  'take-a-guided-tour-to-the-valley-of-ten-thousand-smokes':
    fill(haze, 'M3 34L20 14 34 26 50 12H60L74 28 84 20 97 34Z') +
    fill('#e6ddc8', 'M3 55V34H97V55Z') +
    line(
      'M22 46Q16 38 22 32T22 18M44 50Q38 42 44 36T44 24M66 44Q60 36 66 30T66 16M84 50Q78 42 84 36T84 26',
      stone,
      4,
    ),
} satisfies Drawings

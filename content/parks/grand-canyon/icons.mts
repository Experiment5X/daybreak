import {
  brick,
  cream,
  fill,
  haze,
  ice,
  ink,
  line,
  meadow,
  paleBark,
  redrock,
  sand,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'mather-point':
    fill(haze, 'M3 22L30 18 97 22V34H3Z') +
    fill(redrock, 'M30 52L36 42H42L48 30 54 24 60 30 64 42H72L80 52Z') +
    fill(paleBark, 'M3 54V28H24L30 38 38 40 40 54ZM97 54V46H62V54Z') +
    line('M6 28V18M14 28V18M22 28V18M4 19H24', ink, 3) +
    line('M40 46H70', cream),
  'desert-view-amphitheater':
    fill(sand, 'M3 55V38H97V55Z') +
    fill(haze, 'M3 26L26 18 54 24 97 16V32H3Z') +
    fill(redrock, 'M3 40V28H30L40 34 62 28H97V40Z') +
    line('M30 42Q50 46 70 42M22 47Q50 53 78 47', stone, 4) +
    fill(stone, 'M78 38L80 10H94L96 38Z') +
    line('M79 18H94M87 24V30'),
  'grand-canyon-visitor-center-shuttle-bus-terminal':
    line('M6 53H94') +
    fill(snow, 'M10 48V18Q10 12 18 12H80Q90 12 92 26V48Z') +
    fill(meadow, 'M10 38H92V48H10Z') +
    fill(ice, 'M17 30V19H33V30ZM39 30V19H55V30ZM61 30V19H76V30Z') +
    fill(
      ink,
      'M20 48Q20 41 28 41T36 48 28 54 20 48ZM66 48Q66 41 74 41T82 48 74 54 66 48Z',
    ),
  'bright-angel-trailhead':
    fill(redrock, 'M3 54V8H24L32 22 44 26 50 54Z') +
    line('M8 46L40 42 12 34 34 28 14 20', cream, 3.5) +
    fill(
      wood,
      'M58 32V22Q62 14 76 16L82 6 86 6 87 12 96 18 94 23 86 22 82 32V52H77V38H65V52H60V36Z',
    ) +
    fill(cream, 'M64 18H74V28H64Z'),
  'hopi-point':
    fill('#e59a6c', 'M3 30V12Q50 4 97 12V30Z') +
    fill(haze, 'M3 36V26H20L26 22H44L50 28H66L72 18H84L97 28V36Z') +
    fill(redrock, 'M3 54V36H97V54Z') +
    line('M10 46Q30 38 46 46T90 44', water, 5) +
    fill(brick, 'M3 54L14 46 26 50 34 54ZM97 54L84 48 70 54Z'),
} satisfies Drawings

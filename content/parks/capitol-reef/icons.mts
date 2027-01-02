import {
  brick,
  broadleaf,
  cactus,
  cream,
  fill,
  ink,
  land,
  line,
  paleBark,
  redrock,
  sand,
  shade,
  snow,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'the-castle-viewpoint':
    fill(redrock, 'M3 54L16 36H84L97 54Z') +
    fill(paleBark, 'M20 38V20H28V12H36V18H44V6H56V16H64V10H72V22H80V38Z') +
    line('M32 22V36M50 16V36M68 22V36') +
    line('M14 44H86', cream),
  'capitol-reef-orchards':
    fill(redrock, 'M3 30V12L26 8 50 14 76 7 97 14V34H3Z') +
    land(38) +
    broadleaf(20, 52, 28, cactus) +
    broadleaf(50, 52, 30, cactus) +
    broadleaf(80, 52, 28, cactus) +
    line('M15 36V36M24 32V32M46 34V34M55 30V30M75 32V32M84 36V36', redrock, 5),
  'fruita-schoolhouse':
    fill(redrock, 'M3 46V14L30 6 60 12 97 8V46Z') +
    land(48) +
    fill(wood, 'M24 53V30H76V53Z') +
    fill(sand, 'M18 32L30 18H70L82 32Z') +
    line('M24 38H42M58 38H76M24 46H42M58 46H76') +
    fill(ink, 'M45 53V37H55V53Z'),
  'gifford-house':
    land(48) +
    fill(snow, 'M14 53V32H68V53ZM30 32L42 16 54 32Z') +
    fill(shade, 'M8 33L28 17H44L32 33ZM44 17H56L74 33H56Z') +
    fill(ink, 'M38 53V41H46V53ZM20 46V39H28V46ZM55 46V39H63V46Z') +
    broadleaf(84, 53, 30),
  'petroglyph-panel':
    fill(redrock, 'M4 54V12L30 6 70 9 96 14V54Z') +
    line(
      'M20 20H36L32 34H24ZM24 34V44M32 34V44M28 20V14M22 13L28 9 34 13M50 24H64L60 36H54ZM54 36V46M60 36V46M57 24V18M76 40V30H90M90 40V30L94 24M80 30V22',
      cream,
      3,
    ),
  'panorama-point':
    fill(brick, 'M3 40V26L18 20 30 24 44 14H60L74 24 97 20V40Z') +
    fill(redrock, 'M3 46V34Q50 30 97 34V46Z') +
    line('M8 33H92', cream) +
    fill(sand, 'M3 55V45Q50 40 97 45V55Z') +
    fill(paleBark, 'M10 51L14 42H30L36 51Z'),
  'capitol-reef-national-park-s-scenic-drive':
    fill(redrock, 'M3 42V14L20 8 32 18 44 10 56 20 72 6 97 16V42Z') +
    line('M8 26H92', cream) +
    fill(sand, 'M3 55V38H97V55Z') +
    fill(
      '#5d625f',
      'M30 55Q62 48 46 42 42 39 52 37H58Q54 40 60 43 78 50 62 55Z',
    ),
} satisfies Drawings

import {
  fill,
  haze,
  ice,
  ink,
  land,
  leaf,
  line,
  meadow,
  paleBark,
  pine,
  redrock,
  rock,
  sand,
  shade,
  stone,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'cliff-palace-overlook':
    fill(redrock, 'M3 54V8H97V54Z') +
    fill(ink, 'M8 46Q12 18 50 16T92 46Z') +
    fill(
      sand,
      'M14 46V36H24V28H32V36H40V46ZM42 46V22L47 17 52 22V46ZM54 46V32H64V26H74V36H86V46Z',
    ) +
    line('M28 32V33M47 28V31M69 31V33M19 40V42M60 38V41M80 40V42'),
  'spruce-tree-house-overlook':
    fill(sand, 'M3 54V12Q50 4 97 12V54Z') +
    fill(shade, 'M10 46V30Q50 18 90 30V46Z') +
    fill(paleBark, 'M18 46V32H38V46ZM42 46V28H58V46ZM62 46V34H82V46Z') +
    fill(ink, 'M25 46V38H31V46ZM47 40V33H53V40ZM69 46V40H75V46Z') +
    pine(12, 54, 34) +
    pine(90, 54, 30),
  'far-view-community-sites':
    land(46, meadow) +
    fill(sand, 'M10 52V34H16V30H30V36H46V28H60V34H76V30H84V36H90V52Z') +
    line('M10 42H90M28 36V52M46 36V52M62 34V52M76 36V52') +
    fill(ink, 'M34 48Q37 42 40 48Z'),
  'park-point':
    fill(haze, 'M3 40L30 32 60 36 97 28V44H3Z') +
    fill(leaf, 'M3 55L30 38 62 34 97 50V55Z') +
    fill(stone, 'M36 38V24H60V38Z') +
    fill(ice, 'M34 24V14H62V24Z') +
    fill(wood, 'M30 14L48 6 66 14Z') +
    line('M48 14V24M84 46V16M80 20H88'),
  'sun-temple':
    land(44, sand) +
    fill(rock, 'M8 50V28Q10 20 24 20H76Q90 20 92 28V50Z') +
    fill(
      shade,
      'M16 30Q22 24 34 24V32Q24 34 16 30ZM40 24H60V34H40ZM66 24Q78 24 84 30 76 34 66 32Z',
    ) +
    line('M8 40H92M22 34V40M42 40V50M62 40V50M78 34V40M28 40V50'),
  'sun-point-view':
    fill(paleBark, 'M3 50V16H36L42 30 50 40 58 30 64 16H97V50Z') +
    fill(leaf, 'M3 16Q10 8 36 10V17H3ZM64 17V10Q90 8 97 16V17Z') +
    fill(ink, 'M10 38Q18 26 32 34V40H10ZM66 40V34Q78 26 90 36V40Z') +
    fill(
      sand,
      'M14 40V35H20V40ZM24 40V33H29V40ZM70 40V33H75V40ZM80 40V35H86V40Z',
    ) +
    fill(leaf, 'M40 55Q50 34 60 55Z'),
  'square-tower-house':
    fill(redrock, 'M3 54V10L50 5 97 10V54Z') +
    fill(shade, 'M14 54V26Q50 10 86 26V54Z') +
    fill(sand, 'M38 54V14H60V54ZM20 54V42H38V54ZM60 54V38H78V54Z') +
    fill(ink, 'M46 25V19H52V25ZM46 37V31H52V37ZM46 50V43H52V50Z'),
} satisfies Drawings

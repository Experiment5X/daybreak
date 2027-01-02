import {
  cream,
  deep,
  fill,
  ink,
  land,
  leaf,
  line,
  pine,
  redrock,
  rock,
  sea,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'rainy-lake':
    sea(40, deep) +
    fill(cream, 'M10 40H90L82 50H16Z') +
    fill(snow, 'M26 40V26H76V40Z') +
    line('M22 26H80', leaf, 5) +
    line('M34 31V35M46 31V35M58 31V35M68 31V35') +
    line('M14 10L10 20M30 6L26 16M48 8L44 18M66 6L62 16M84 10L80 20', water, 4),
  'kabetogama-lake':
    sea(40, deep) +
    fill(
      ink,
      'M14 40Q24 26 44 30L52 26Q50 12 62 12L82 18 68 22 66 36Q60 48 40 48T14 40Z',
    ) +
    line('M26 36L34 34M30 42L40 39M44 36L50 35', snow, 3) +
    line('M54 27L64 29', snow, 3.5) +
    line('M62 17V17', redrock, 4),
  'kettle-falls-hotel':
    land(50) +
    fill(snow, 'M10 52V24H90V52Z') +
    fill(redrock, 'M6 26L18 10H82L94 26Z') +
    fill(redrock, 'M8 38H92V33H8Z') +
    line(
      'M12 52V38M28 52V38M72 52V38M88 52V38M26 28V30M42 28V30M58 28V30M74 28V30',
    ) +
    fill(ink, 'M44 52V42H56V52Z'),
  'ellsworth-rock-gardens':
    fill(leaf, 'M3 30Q20 10 50 14T97 30V40H3Z') +
    fill(stone, 'M8 54V46H92V54ZM18 46V38H82V46ZM28 38V30H72V38Z') +
    fill(rock, 'M44 30V20H36V14H64V20H56V30Z') +
    line('M14 44V40M24 36V32M78 36V32M88 44V40', '#d9679a', 5),
  'grassy-bay-cliffs':
    fill('#d3a08e', 'M20 48L24 14 40 8 60 12 78 8 97 16V48Z') +
    line('M34 18V40M50 20V44M66 16V38M84 20V44') +
    pine(34, 11, 9) +
    pine(70, 11, 9) +
    pine(88, 14, 10) +
    sea(46, deep),
  'rainy-lake-ethnobotanical-garden':
    land(44) +
    fill(
      leaf,
      'M28 48Q10 40 14 22 30 28 28 48ZM28 48Q46 40 42 22 28 28 28 48Z',
    ) +
    fill(redrock, 'M22 16L28 8 34 16 28 24Z') +
    line('M28 50V24') +
    fill(wood, 'M70 54V34H75V54Z') +
    fill(cream, 'M56 20H90V38H56Z') +
    fill(leaf, 'M66 34Q66 24 80 24 80 34 66 34Z'),
} satisfies Drawings

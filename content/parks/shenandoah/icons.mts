import {
  cactus,
  cream,
  fill,
  land,
  leaf,
  line,
  paleBark,
  picnicTable,
  pine,
  snow,
  stone,
  trunk,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'big-meadows-picnic-grounds':
    fill('#7d9db0', 'M3 32Q24 18 48 24T97 20V36H3Z') +
    land(36, '#d9c060') +
    picnicTable(38, 52, 40) +
    fill(
      paleBark,
      'M70 42L66 36 72 37H84L88 30 86 24 91 27 96 28 92 38 86 44V53H82V45H76V53H72Z',
    ),
  'dark-hollow-falls-trailhead':
    fill(leaf, 'M3 54V14Q24 2 50 8T97 14V54Z') +
    fill(stone, 'M28 54V40H36V28H44V16H64V28H72V40H80V54Z') +
    fill(snow, 'M48 16H60V28H66V40H72V54H38V40H44V28H48Z') +
    line('M44 28H66M38 40H72'),
  'crescent-rock-overlook':
    fill('#7d9db0', 'M3 44Q20 18 40 30T97 24V54H3Z') +
    fill(stone, 'M97 54V12Q70 8 56 22 74 22 76 34 78 46 64 54Z') +
    line('M84 16V48M72 14L82 20') +
    pine(90, 14, 11),
  'blackrock-summit-trailhead':
    fill(
      '#5d6a70',
      'M6 54L14 42 20 44 28 30 36 32 44 16 54 10 62 20 70 30 78 32 86 46 94 54Z',
    ) +
    line(
      'M28 30L34 42 20 44M44 16L50 30 36 32M54 10L60 26 50 30 52 44 34 42M70 30L62 40 52 44M78 32L74 46 62 40',
    ) +
    line('M10 54H92', leaf, 4),
  'bearfence-viewpoint-trailhead':
    fill('#7d9db0', 'M3 54V40Q30 28 97 36V54Z') +
    fill(
      stone,
      'M10 54L14 30 22 20 28 32 34 54ZM30 54L36 22 46 10 54 24 56 54ZM52 54L58 28 68 18 76 32 78 54ZM74 54L80 34 88 28 94 54Z',
    ) +
    line('M42 22V36M64 30V42M20 32V42', cream, 3),
  'fishers-gap-overlook':
    fill('#7d9db0', 'M14 40Q30 24 50 34T88 30V46H14Z') +
    fill(cactus, 'M14 54V42Q50 36 88 42V54Z') +
    trunk(12, 54, 10, 50, wood) +
    trunk(88, 54, 10, 50, wood) +
    fill(
      '#d0783f',
      'M3 20Q4 4 24 6 50 2 74 6 96 4 97 20 84 26 74 16 50 12 28 16 18 26 3 20Z',
    ) +
    fill(stone, 'M20 54V48H80V54Z'),
} satisfies Drawings

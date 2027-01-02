import {
  bark,
  brick,
  cream,
  fill,
  ink,
  leaf,
  line,
  pine,
  redrock,
  rock,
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
  'beaver-marsh-viewing-platform':
    sea(42) +
    fill(wood, 'M28 42Q30 20 52 18 66 18 72 26L82 28Q88 34 80 38L72 42Z') +
    fill(bark, 'M30 42Q14 46 6 38 8 30 22 32Z') +
    line('M12 34L22 42M20 32L12 40') +
    fill(snow, 'M74 38H80V43H74Z') +
    line('M68 28V28', ink, 5) +
    line('M92 52V22', leaf, 3) +
    line('M92 30V22', wood, 6),
  'brandywine-falls-trailhead-information':
    fill(shade, 'M3 54V16L30 10H72L97 18V54Z') +
    fill(snow, 'M34 12H68L70 24 76 34 82 50H20L28 34 32 24Z') +
    line('M42 16V46M52 14V46M62 18V46', water, 3.5) +
    line('M6 28H26M6 40H22M76 28H94M82 40H94') +
    fill(water, 'M10 55Q50 42 90 55Z'),
  'everett-covered-bridge':
    fill(water, 'M10 55Q50 46 90 55Z') +
    fill(stone, 'M6 54V42H24V54ZM76 54V42H94V54Z') +
    fill(redrock, 'M12 44V22H88V44Z') +
    fill(shade, 'M6 24L18 10H82L94 24Z') +
    fill(ink, 'M16 44V30Q24 22 32 30V44Z') +
    line('M42 26V42M52 26V42M62 26V42M72 26V42'),
  'ledges-overlook':
    fill(leaf, 'M3 30Q20 14 40 24 60 12 97 26V40H3Z') +
    fill(rock, 'M3 55V34H40L44 40H62L66 46H84V55Z') +
    line('M3 42H40M3 49H60M18 34V42M30 42V49M52 40V49') +
    pine(14, 34, 26) +
    pine(28, 34, 20),
  'kendall-lake-pier-and-shelter':
    sea(38) +
    line('M8 46H64M14 46V55M30 46V55M46 46V55M62 46V55', wood, 4) +
    line('M18 44V28M46 44V28', wood, 4) +
    fill(brick, 'M8 30L32 12 56 30Z') +
    fill(leaf, 'M64 38Q68 22 78 28 86 18 97 30V38Z'),
  'boston-mill-station':
    line('M5 54H95M14 54V50M30 54V50M70 54V50M86 54V50') +
    fill(brick, 'M6 46V20H46L52 30V46Z') +
    fill(cream, 'M12 32V25H22V32ZM28 32V25H38V32Z') +
    fill('#e9c34f', 'M6 40H52V46H6Z') +
    fill(ink, 'M10 51Q10 45 16 45T22 51ZM36 51Q36 45 42 45T48 51Z') +
    fill(sand, 'M64 50V32H90V50Z') +
    fill(wood, 'M58 34L66 22H88L96 34Z'),
} satisfies Drawings

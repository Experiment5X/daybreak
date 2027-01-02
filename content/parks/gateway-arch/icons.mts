import {
  brick,
  broadleaf,
  cactus,
  cream,
  deep,
  fill,
  ice,
  ink,
  land,
  line,
  redrock,
  sea,
  snow,
  stone,
  water,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'gateway-arch-monument':
    land(50) +
    fill(stone, 'M22 52Q28 6 50 5 72 6 78 52H70Q66 14 50 13 34 14 30 52Z') +
    line('M34 24L40 27M66 24L60 27'),
  'old-courthouse':
    fill(snow, 'M6 52V32H94V52Z') +
    fill(cactus, 'M34 22Q36 8 50 6 64 8 66 22Z') +
    fill(cream, 'M36 32V22H64V32Z') +
    fill(snow, 'M32 34L50 26 68 34V52H32Z') +
    line(
      'M40 52V38M47 52V38M54 52V38M61 52V38M50 6V3M16 40V46M24 40V46M76 40V46M84 40V46',
    ),
  'a-view-from-the-top':
    fill(stone, 'M4 52V10H96V52Z') +
    fill(ice, 'M12 20H44V42H12ZM56 20H88V42H56Z') +
    fill(brick, 'M14 42V32H22V26H30V36H38V42ZM60 42V28H68V34H76V24H84V42Z'),
  'the-riverfront':
    sea(42, deep) +
    fill(snow, 'M12 44V32H74V44ZM20 32V22H66V32Z') +
    fill(redrock, 'M74 28Q88 22 94 36 92 48 80 48H74ZM6 44H82L76 50H12Z') +
    fill(ink, 'M28 22V8H34V22ZM42 22V8H48V22Z') +
    line('M26 27H60M20 38H68'),
  'north-pond':
    land(40) +
    fill(water, 'M8 46Q20 36 50 37T92 46Q50 60 8 46Z') +
    broadleaf(16, 40, 32, cactus) +
    broadleaf(84, 40, 28) +
    fill(
      snow,
      'M40 46Q44 40 52 42L54 34Q58 30 62 35L66 37 60 39 62 46Q52 52 40 46Z',
    ),
  'eads-bridge':
    fill(deep, 'M3 46H97V55H3Z') +
    fill(stone, 'M30 52V18H38V52ZM62 52V18H70V52Z') +
    line('M3 42Q16 18 30 32M38 36Q50 16 62 36M70 32Q84 18 97 42', brick, 4.5) +
    line('M3 20H97', ink, 6) +
    line('M12 32V22M20 27V22M46 28V22M54 28V22M80 27V22M88 32V22'),
} satisfies Drawings

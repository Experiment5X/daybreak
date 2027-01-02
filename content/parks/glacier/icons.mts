import {
  bark,
  cream,
  deep,
  fern,
  fill,
  haze,
  ice,
  ink,
  leaf,
  line,
  pine,
  sand,
  sea,
  shade,
  snow,
  stone,
  trunk,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'lake-mcdonald-lodge':
    fill(haze, 'M3 36L24 12 42 28 62 8 97 34V40H3Z') +
    fill(wood, 'M20 46V28H80V46Z') +
    fill(shade, 'M14 30L28 16H72L86 30Z') +
    fill(wood, 'M38 30L50 14 62 30Z') +
    line('M28 34V38M38 34V38M62 34V38M72 34V38', '#e9c34f', 4) +
    line('M50 46V34M20 40H80') +
    sea(46),
  'trail-of-the-cedars':
    trunk(22, 50, 20, 48) +
    trunk(78, 50, 20, 48) +
    fill(
      leaf,
      'M3 16V4H97V16Q86 22 76 14 62 22 50 14 38 22 26 14 14 22 3 16Z',
    ) +
    fern(50, 40, 0.7) +
    fill(sand, 'M3 55V48H97V55Z') +
    line('M22 48V55M42 48V55M62 48V55M82 48V55'),
  'wild-goose-island-ice-age-glaciers':
    fill(haze, 'M3 36V22L18 8 32 24 42 30 56 30 68 18 82 6 97 24V36Z') +
    sea(36, deep) +
    fill(stone, 'M34 46L40 40H60L66 46Z') +
    pine(44, 42, 20) +
    pine(51, 42, 24) +
    pine(58, 42, 16),
  'many-glacier-hotel':
    fill(stone, 'M3 34L16 20 30 26 50 5 64 20 78 14 97 34Z') +
    fill(bark, 'M8 48V30H92V48Z') +
    fill(wood, 'M4 31L12 20H88L96 31ZM18 30L27 16 36 30ZM64 30L73 16 82 30Z') +
    line('M16 38H84M16 44H84', cream) +
    sea(48),
  'running-eagle-falls-trailhead':
    fill(shade, 'M6 50V12L28 6 50 10 72 6 94 14V50Z') +
    fill(snow, 'M42 12H58L60 24H40ZM44 30H56L60 50H40Z') +
    fill(ink, 'M36 32Q50 20 64 32 50 38 36 32Z') +
    fill(water, 'M8 54Q24 44 50 46T92 54Z') +
    line('M14 20H32M68 20H86M14 34H30M70 36H86'),
  'jackson-glacier-overlook-recent-mountain-glaciers':
    fill(haze, 'M3 48L20 26 32 30 52 6 66 22 78 18 97 48Z') +
    fill(ice, 'M30 36L44 24 56 28 66 24 76 36 62 40 52 46 42 40Z') +
    line('M44 30L46 38M56 32L54 40') +
    pine(12, 55, 26) +
    pine(26, 55, 18) +
    pine(88, 55, 24),
} satisfies Drawings

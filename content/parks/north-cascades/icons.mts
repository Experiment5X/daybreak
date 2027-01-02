import {
  bark,
  cactus,
  deep,
  fill,
  ice,
  land,
  leaf,
  line,
  pine,
  redrock,
  rock,
  sand,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'diablo-lake-overlook':
    fill('#5d6a70', 'M3 34L18 12 30 22 46 6 60 24 76 10 97 34Z') +
    fill(snow, 'M40 14L46 6 54 16 47 20ZM70 16L76 10 84 20 77 23Z') +
    fill('#3fc0b4', 'M3 34H97V55H3Z') +
    fill(leaf, 'M40 44Q50 34 64 42L66 46H40ZM3 55L8 44 22 48 26 55Z'),
  'gorge-creek-falls':
    fill(shade, 'M30 50V8H70V50Z') +
    fill('#5d6a70', 'M3 54V10L34 6 42 20 40 54ZM97 54V10L64 6 58 20 62 54Z') +
    line('M52 8L48 22 54 34 50 50', snow, 7) +
    line('M28 54V30M72 54V30M3 30H97', bark, 4) +
    pine(12, 28, 20) +
    pine(88, 28, 20),
  'ross-dam-trail':
    fill(leaf, 'M3 54V16L20 10 30 54ZM97 54V16L80 10 70 54Z') +
    fill(deep, 'M18 20H82V28H18Z') +
    fill(rock, 'M14 24Q50 34 86 24L72 54Q50 58 28 54Z') +
    line(
      'M24 34Q50 42 76 34M28 43Q50 50 72 43M38 30L42 54M50 32V55M62 30L58 54',
    ),
  'thunder-knob-trail':
    fill('#3fc0b4', 'M3 38H97V55H3Z') +
    fill(stone, 'M10 48Q16 20 46 16 78 18 90 48Z') +
    pine(34, 22, 18) +
    pine(50, 20, 18) +
    line('M68 4L60 14H70L62 26', '#e9c34f', 4) +
    line('M24 42Q40 34 56 42M50 30Q62 28 70 36'),
  'rainbow-falls-north-cascades':
    fill(shade, 'M6 54V10L30 6H72L94 12V54Z') +
    line('M50 8V48', snow, 10) +
    line('M24 50Q28 26 50 24T80 50', redrock, 4) +
    line('M30 50Q34 32 50 30T74 50', '#e9c34f', 4) +
    line('M36 50Q40 38 50 36T68 50', leaf, 4) +
    fill(water, 'M6 55Q50 44 94 55Z'),
  'cascade-pass-trail':
    fill(
      '#5d6a70',
      'M3 50L14 14 24 20 32 6 42 30 50 38 58 30 70 8 78 18 88 12 97 50Z',
    ) +
    fill(ice, 'M18 28L26 24 34 32 28 38ZM66 28L74 22 82 30 74 36Z') +
    land(44, cactus) +
    line('M30 54Q60 52 46 46 42 42 50 38', sand, 4),
  'river-loop-trail':
    fill(water, 'M3 55V36Q30 32 50 40T97 36V55Z') +
    pine(12, 38, 34) +
    pine(28, 36, 28) +
    pine(88, 38, 34) +
    fill(stone, 'M34 54L40 48H52L56 54Z') +
    line('M30 42L76 30M32 42V34M74 30V22M32 34L74 22', wood, 4),
} satisfies Drawings

import {
  brick,
  deep,
  fill,
  land,
  leaf,
  line,
  palm,
  sand,
  sea,
  stone,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'pola-island-trail':
    sea(44) +
    fill(stone, 'M20 50V28L29 12 40 18 50 7 60 20 68 16 78 32 82 50Z') +
    fill(leaf, 'M23 23L29 12 40 18 50 7 60 20 68 16 75 27 62 29 50 20 38 28Z') +
    line('M34 34V46M49 28V46M65 35V46'),
  'mount-alava':
    fill(leaf, 'M3 55L24 32 36 36 54 16 72 34 82 30 97 55Z') +
    line('M54 16V4M47 9H61M49 16L54 6 59 16') +
    line('M62 30L97 12') +
    fill(brick, 'M74 27H90V37H74ZM82 27V20'),
  'cape-taputapu':
    sea(40) +
    fill(wood, 'M3 55V22L18 14 40 20 52 30 50 38 60 44 56 55Z') +
    palm(20, 18, 12) +
    line('M62 44Q66 30 78 30 90 32 86 42 80 42 80 38', deep, 4),
  'saua-village':
    land(48) +
    fill(stone, 'M14 53L20 45H80L86 53Z') +
    line('M26 45V30M42 45V30M58 45V30M74 45V30', wood, 4) +
    fill(sand, 'M15 32Q24 8 50 8T85 32Z') +
    line('M30 18V28M50 12V28M70 18V28'),
} satisfies Drawings

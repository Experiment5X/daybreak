import {
  cream,
  deep,
  fill,
  ink,
  leaf,
  line,
  redrock,
  sea,
  shade,
  snow,
  stone,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'iliamna-volcano':
    fill(snow, 'M3 54L24 36 40 14 48 10 58 14 76 36 97 54Z') +
    fill(stone, 'M3 54L24 36 32 44 44 34 52 46 64 36 76 36 97 54Z') +
    line('M54 12Q50 6 58 4T70 6', stone, 4),
  'redoubt-volcano':
    fill(stone, 'M10 54L36 24H62L90 54Z') +
    fill(snow, 'M28 33L36 24H62L71 34 62 32 54 40 46 32 38 38Z') +
    fill(shade, 'M40 24Q28 18 36 10 42 2 54 4 68 2 72 12 74 20 58 24Z') +
    sea(50),
  'go-fishing-on-lake-clark':
    sea(44, deep) +
    fill(redrock, 'M10 28Q28 10 54 22L70 10 68 24 72 40 54 30Q28 42 10 28Z') +
    line('M20 24V24', ink, 4) +
    line('M26 20Q32 27 26 34') +
    line('M90 50Q94 20 78 4L10 28', ink, 2.4),
  'kayak-from-port-alsworth-to-tommy-island':
    fill(leaf, 'M56 36Q62 22 72 24 82 16 90 26L96 36Z') +
    sea(36, deep) +
    fill('#e9c34f', 'M6 42Q32 46 72 42 58 54 38 54 18 54 6 42Z') +
    fill(redrock, 'M30 43V28H42V43Z') +
    line('M36 24V20', wood, 7) +
    line('M14 24L58 42') +
    fill(cream, 'M8 20L18 20 16 28ZM54 38L64 40 58 47Z'),
  'hike-up-tanalian-mountain':
    fill(stone, 'M3 54L30 24 42 28 62 6 78 30 97 54Z') +
    fill(leaf, 'M3 54L24 31 40 40 58 36 76 42 97 54Z') +
    line('M22 52L42 46 34 38 56 32 52 24 62 16', cream, 3) +
    line('M62 6V4'),
} satisfies Drawings

import {
  fill,
  leaf,
  line,
  sand,
  snow,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'great-kobuk-sand-dunes':
    fill(
      leaf,
      'M3 36V28L9 18 15 28 21 16 28 28 34 20 40 30 48 22 54 30 62 18 70 30 78 20 84 30 90 18 97 30V38H3Z',
    ) +
    fill(sand, 'M3 54V44Q24 24 44 38 66 26 97 42V54Z') +
    line('M12 48Q28 40 40 48M50 46Q66 38 86 48', '#c48a52', 3),
  'jade-mountains':
    fill('#5fa98c', 'M3 54L18 28 28 34 46 10 60 26 74 14 97 54Z') +
    fill('#397b68', 'M46 10L60 26 66 54H48L52 36ZM74 14L97 54H78L72 32Z') +
    fill(snow, 'M39 19L46 10 55 20 48 24Z'),
} satisfies Drawings

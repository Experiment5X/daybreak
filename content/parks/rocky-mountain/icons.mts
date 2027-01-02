import {
  cream,
  deep,
  fill,
  haze,
  ink,
  land,
  leaf,
  line,
  pine,
  sand,
  shade,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'bear-lake':
    fill(stone, 'M3 34L26 20 40 8H56L62 20 78 24 97 34Z') +
    fill(deep, 'M3 34H97V55H3Z') +
    fill(
      wood,
      'M30 50V42L26 36 30 28 36 30 42 28 46 34Q66 32 72 42V50H64V46H46V50Z',
    ) +
    line('M32 36V36', cream, 3),
  'sprague-lake':
    fill(haze, 'M3 30L18 14 32 22 50 6 66 20 82 12 97 30V34H3Z') +
    fill(water, 'M3 34H97V55H3Z') +
    line('M20 50Q50 38 88 48', wood, 6) +
    line('M30 46V36M50 43V33M70 44V34M30 37Q50 30 70 35', wood, 3) +
    pine(8, 36, 20) +
    pine(92, 36, 22),
  'moraine-park':
    fill(stone, 'M3 30L20 12 34 22 52 6 68 20 84 12 97 30V34H3Z') +
    fill('#d9c060', 'M3 55V32H97V55Z') +
    line('M20 34Q50 36 36 42T60 55', water, 5) +
    fill(wood, 'M62 34H80L84 24 92 26 93 30 87 33 84 42V50H79V42H68V50H63Z') +
    line('M86 24L80 14M89 25L93 14M82 18L77 18', wood, 3),
  'sheep-lakes':
    land(40) +
    fill(water, 'M6 47Q16 41 38 44 42 50 24 52T6 47Z') +
    fill(
      shade,
      'M44 34Q46 22 60 22L74 20 78 12 88 12 94 20 88 26 82 28 80 38V50H74V40H56V50H50V40Z',
    ) +
    line('M82 14Q70 4 68 14 68 22 76 20', sand, 5),
  'alluvial-fan':
    fill(leaf, 'M3 40V16L36 8 46 18 54 18 64 8 97 16V40Z') +
    fill(shade, 'M44 20H56L92 54H8Z') +
    line('M50 14V26L40 36 32 52M50 26L60 38 66 52', snow, 6) +
    fill(stone, 'M44 50L50 42 56 50ZM16 54L22 46 30 54ZM74 54L80 46 86 54Z'),
  'forest-canyon-overlook':
    fill(stone, 'M3 26L20 10 36 20 54 6 72 18 88 10 97 22V34H3Z') +
    fill(snow, 'M14 16L20 10 27 15 20 20ZM48 11L54 6 61 11 54 16Z') +
    fill(leaf, 'M3 54V28Q34 30 50 54ZM97 54V26Q66 30 50 54Z') +
    line('M12 40V46M24 42V48M76 42V48M88 40V46'),
  'many-parks-curve':
    fill(leaf, 'M3 54V24L30 14 60 10 97 22V54Z') +
    line('M8 48H62Q86 46 84 34 80 24 54 26L20 32', ink, 11) +
    line('M8 48H62Q84 46 82 34 78 26 54 27L20 32', stone, 7) +
    line('M16 48H26M36 48H46M56 48H64M44 29L54 27', '#e9c34f', 2.4),
} satisfies Drawings

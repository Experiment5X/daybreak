import {
  bark,
  cactus,
  cream,
  fill,
  house,
  ink,
  land,
  leaf,
  line,
  paleBark,
  sand,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'earth-lodge':
    fill(cactus, 'M4 54Q12 18 50 14 88 18 96 54Z') +
    fill(wood, 'M34 54V32H66V54Z') +
    fill(ink, 'M41 54V38H59V54Z') +
    line('M30 32H70', paleBark, 5) +
    line('M20 42L26 36M74 36L80 42'),
  'great-temple-mound-complex':
    fill(cactus, 'M3 54L22 16H64L86 54Z') +
    fill(leaf, 'M64 16L86 54H97L72 20Z') +
    line(
      'M36 54L40 16M50 54L46 16M37 46H49M38 38H48M39 30H48M40 23H47',
      sand,
      3,
    ) +
    fill(cream, 'M42 16V10H56V16Z') +
    fill(sand, 'M38 11L49 3 60 11Z'),
  'cornfield-mound':
    fill(cactus, 'M3 55Q14 42 50 40T97 55Z') +
    line('M24 48V12M50 46V8M76 48V12', leaf, 4) +
    fill(
      '#e9c34f',
      'M28 30Q30 16 36 14 40 24 34 32ZM54 28Q56 14 62 12 66 22 60 30ZM80 30Q82 16 88 14 92 24 86 32Z',
    ) +
    fill(
      leaf,
      'M24 40Q12 36 10 22 22 26 24 40ZM50 38Q38 34 36 20 48 24 50 38ZM76 40Q66 36 64 24 74 28 76 40Z',
    ),
  'funeral-mound':
    fill(paleBark, 'M3 54L26 14H74L97 54Z') +
    fill(cactus, 'M20 24L26 14H74L80 24Z') +
    line('M16 32H84M12 40H88M7 47H93') +
    line('M26 14H74'),
  'british-trading-post':
    land(48) +
    fill(
      wood,
      'M6 52V24L11 17 16 24 21 17 26 24 31 17 36 24V52ZM64 52V24L69 17 74 24 79 17 84 24 89 17 94 24V52Z',
    ) +
    line('M16 26V50M26 26V50M74 26V50M84 26V50') +
    house(50, 52, 26, 34, sand, bark),
  'civil-war-earthworks':
    fill(cactus, 'M3 54Q12 28 34 30L42 38H62L70 30Q90 28 97 54Z') +
    fill(ink, 'M28 22L74 12 78 21 34 34Z') +
    fill(
      wood,
      'M38 40Q38 28 50 28T62 40 50 52 38 40ZM45 40Q45 46 50 46T55 40 50 34 45 40Z',
    ) +
    line('M50 30V50M40 40H60', wood, 3),
} satisfies Drawings

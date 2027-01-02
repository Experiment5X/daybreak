import {
  bark,
  cream,
  deep,
  fill,
  ice,
  ink,
  land,
  leaf,
  line,
  pine,
  redrock,
  sand,
  shade,
  snow,
  stone,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'kennecott-mines-national-historic-landmark':
    fill(stone, 'M3 50L24 24 40 8 60 20 97 50Z') +
    fill(redrock, 'M12 53V40H26V30H40V20H52V10H66V22H76V34H86V53Z') +
    line('M12 40H86M26 30H76M40 20H66', snow, 3) +
    line(
      'M22 46V48M36 46V48M50 46V48M64 46V48M76 46V48M50 26V28M62 26V28',
      snow,
      4,
    ),
  'root-glacier':
    fill('#5d6a70', 'M3 34L22 10 40 26 60 6 78 24 97 34Z') +
    fill(
      ice,
      'M3 55V40L14 32 22 40 32 30 44 40 54 30 64 40 76 30 86 38 97 32V55Z',
    ) +
    line('M14 34L18 54M32 32L34 54M54 32L52 54M76 32L72 54', deep, 3),
  'gilahina-trestle':
    line('M3 12H97', ink, 5) +
    line(
      'M14 14L8 54M14 14L20 54M38 14L32 54M38 14L44 54M62 14L56 54M62 14L68 54M86 14L80 54M86 14L92 54M4 28H96M4 42H96M14 14L38 42M38 14L62 42M62 14L86 42',
      bark,
      3.5,
    ),
  'boreal-forest-trail':
    land(48) +
    pine(16, 52, 40) +
    pine(84, 52, 42) +
    fill(snow, 'M30 52V14H38V52ZM62 51V12H70V51Z') +
    line('M32 18H35M34 28H37M32 38H35M64 16H67M66 26H69M64 36H67') +
    fill(
      '#e9c34f',
      'M22 20Q20 4 34 4T48 20Q34 28 22 20ZM54 18Q52 2 66 2T80 18Q66 26 54 18Z',
    ) +
    line('M50 55Q56 50 50 46', sand, 5),
  'kuskulana-bridge':
    fill(shade, 'M3 54V26H18L32 54ZM97 54V26H82L68 54Z') +
    fill(ice, 'M36 54Q50 46 64 54Z') +
    line('M3 22H97M18 22L36 38H64L82 22', redrock, 5) +
    line('M30 24L36 37 44 24 50 37 56 24 64 37 70 24', redrock, 3),
  'nabesna-road':
    fill(snow, 'M3 34L20 22 42 8H60L80 22 97 34Z') +
    line('M42 10L36 22M60 10L64 24', stone, 3) +
    land(36, leaf) +
    fill(sand, 'M34 55L46 34H54L68 55Z') +
    line('M50 38V41M50 46V50', cream, 3) +
    pine(16, 50, 22) +
    pine(84, 50, 22),
  'crystalline-hills-trail':
    fill('#c9c6d6', 'M3 54L14 32 24 36 36 14 46 28 58 8 70 26 80 20 97 54Z') +
    line(
      'M36 14L40 32 30 54M58 8L56 30 64 54M70 26L74 40 84 54M14 32L18 54M40 32L56 30',
    ) +
    line('M8 54H94', leaf, 4),
} satisfies Drawings

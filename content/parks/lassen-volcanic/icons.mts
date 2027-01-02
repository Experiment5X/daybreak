import {
  brick,
  cactus,
  cream,
  deep,
  fill,
  haze,
  ice,
  ink,
  land,
  line,
  pine,
  redrock,
  snow,
  stone,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'manzanita-lake-area':
    fill(stone, 'M14 32L40 14 52 8 64 16 86 32Z') +
    fill(snow, 'M36 17L52 8 64 16 56 22 48 17 42 22Z') +
    fill(deep, 'M3 32H97V55H3Z') +
    line('M34 42L50 50 68 42', ice, 3) +
    line(
      'M10 55Q14 44 8 38M10 48L18 40M90 55Q84 44 92 36M88 46L80 40',
      redrock,
      4,
    ) +
    fill(
      cactus,
      'M3 38Q6 28 20 34 22 42 12 42ZM97 36Q92 28 80 34 78 42 88 42Z',
    ),
  'sulphur-works':
    fill('#e9c34f', 'M3 54Q10 34 32 36 50 28 68 36 90 34 97 54Z') +
    fill(stone, 'M26 50Q30 42 50 42T74 50Q66 54 50 54T26 50Z') +
    line(
      'M38 38Q30 30 38 24T36 8M52 36Q44 28 52 20T50 5M66 38Q58 30 66 24T64 10',
      stone,
      4.5,
    ),
  'devastated-area':
    fill(haze, 'M3 36L34 16 50 8 66 18 97 36Z') +
    fill('#e6ddc8', 'M3 55V36H97V55Z') +
    fill(brick, 'M28 50L32 32 46 24 62 28 72 40 70 50Z') +
    line('M46 24L48 38 40 50M48 38L62 42') +
    line('M14 52L24 48M78 50L92 46M86 48L84 42', wood, 4),
  'lake-helen':
    fill(stone, 'M3 34L28 22 46 6 58 10 72 24 97 34Z') +
    fill(snow, 'M10 31L28 22 34 30 24 35ZM52 20L60 13 70 24 60 32Z') +
    fill('#2f6fa8', 'M6 44Q12 33 50 33T94 44Q86 55 50 55T6 44Z') +
    fill(snow, 'M20 46L34 42 44 46 30 50ZM58 48L70 44 78 48 68 51Z'),
  'emerald-lake':
    fill(stone, 'M3 30L20 18 44 24 68 12 97 30V36H3Z') +
    pine(16, 36, 26) +
    pine(30, 35, 20) +
    pine(72, 35, 26) +
    pine(86, 36, 30) +
    fill('#2fa37a', 'M6 44Q14 33 50 33T94 44Q84 55 50 55T6 44Z') +
    line('M28 44H46M52 48H70', cream),
  'loomis-museum':
    land(50) +
    fill(stone, 'M12 52V28H88V52Z') +
    fill(brick, 'M6 30L20 16H80L94 30Z') +
    fill(stone, 'M36 52V26L50 14 64 26V52Z') +
    fill(ink, 'M43 52V40Q50 32 57 40V52Z') +
    line('M20 38H28M18 46H26M72 38H80M74 46H82') +
    line('M32 28L50 12 68 28', wood, 4),
  'lassen-peak-scenic-vista':
    fill(stone, 'M3 54L26 32 42 10 50 14 56 8 72 26 97 54Z') +
    fill(ink, 'M46 20L52 14 60 22 54 30Z') +
    line('M14 50L46 46 32 40 58 38 46 32', cream, 3) +
    fill(haze, 'M78 34L97 30V54Z'),
} satisfies Drawings

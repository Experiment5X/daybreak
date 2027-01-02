import {
  cream,
  fill,
  haze,
  ink,
  land,
  line,
  meadow,
  paleBark,
  redrock,
  rock,
  snow,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'big-badlands-overlook':
    fill(
      paleBark,
      'M3 50L10 24 16 30 24 12 32 28 40 18 48 30 58 10 66 26 74 16 82 30 90 20 97 50Z',
    ) +
    line(
      'M12 38L24 34 36 39 48 35 60 39 72 34 90 39M8 45L24 42 48 44 72 42 92 45',
      redrock,
    ) +
    fill(meadow, 'M3 55V49H97V55Z'),
  'door-trailhead':
    fill(
      rock,
      'M3 53L8 20 16 14 22 20 34 10 40 24 42 53ZM97 53L92 18 82 10 74 20 66 14 60 26 58 53Z',
    ) +
    fill(wood, 'M30 55L45 38H55L70 55Z') +
    line('M38 47H62M34 51H66') +
    line('M12 32H36M64 32H90', redrock),
  'window-trailhead':
    fill(
      rock,
      'M4 53L10 18 20 22 30 8 42 16 56 6 68 16 80 10 90 24 96 53ZM36 42H64L66 28 56 20 44 22 34 30Z',
    ) +
    fill(redrock, 'M36 42L44 32 50 37 58 30 64 42Z') +
    line('M12 40H28M72 40H92'),
  'fossil-exhibit-trailhead':
    land(46, rock) +
    fill(
      snow,
      'M14 38Q16 20 36 18L54 20 60 14 62 21Q80 24 86 38L80 42H56L50 37 38 43H18Z',
    ) +
    fill(ink, 'M30 26Q38 22 42 29 36 34 30 31Z') +
    line('M58 42V36M64 42V35M70 42V35M76 42V36'),
  'panorama-point-overlook':
    fill(haze, 'M3 28L24 22 50 26 76 20 97 27V38H3Z') +
    fill(meadow, 'M3 50V34Q50 28 97 34V50Z') +
    line('M8 42Q28 34 42 40 58 46 74 38 84 34 94 37', water, 5) +
    fill(paleBark, 'M3 55L12 44 20 48 30 38 42 50 97 55Z'),
  'yellow-mounds-overlook':
    fill(rock, 'M3 42L18 14 26 20 38 8 50 22 62 12 76 24 97 42Z') +
    fill('#e9c34f', 'M3 55Q6 34 22 32 38 34 42 46 48 30 64 28 84 32 97 55Z') +
    line('M8 46Q20 40 34 46M52 42Q66 36 82 44', redrock, 3.5),
  'pinnacles-overlook':
    fill(
      paleBark,
      'M6 54L14 20 20 36 28 6 36 32 44 14 50 34 60 4 68 34 76 18 82 38 88 26 95 54Z',
    ) + line('M12 42H30M34 42H54M60 42H78M26 24H32M57 20H64', cream),
} satisfies Drawings

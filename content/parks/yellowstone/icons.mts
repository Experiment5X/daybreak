import {
  brick,
  fill,
  ice,
  line,
  redrock,
  rock,
  snow,
  stone,
  water,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'artist-point-trailhead-4k8':
    fill('#e9c34f', 'M3 54V12L30 8 42 20 40 54ZM97 54V12L70 8 60 20 62 54Z') +
    fill(snow, 'M44 14H58L62 48H40Z') +
    fill(water, 'M34 55Q50 42 68 55Z') +
    line('M12 22L28 28M10 36L30 42M88 22L74 28M90 36L72 42', redrock, 4) +
    line('M49 20V42M54 20V42', ice, 3),
  'artists-paintpots-trail':
    fill(rock, 'M3 54Q20 36 50 38T97 54Z') +
    fill('#ef9aa6', 'M12 48Q14 38 30 38T48 48Q40 54 30 54T12 48Z') +
    fill('#8ea3bd', 'M54 46Q56 36 70 36T88 46Q82 52 70 52T54 46Z') +
    fill('#ef9aa6', 'M20 42Q20 28 30 28T40 42 30 46 20 42Z') +
    line('M62 42Q62 32 70 32T78 42') +
    line('M30 20L30 12M22 22L16 15M38 22L44 15', brick, 4),
  'biscuit-basin-trailhead-ok4':
    fill(rock, 'M3 54Q50 32 97 54Z') +
    fill('#d0783f', 'M12 46Q16 32 50 32T88 46Q82 55 50 55T12 46Z') +
    fill('#e9c34f', 'M20 45Q24 36 50 36T80 45Q74 51 50 51T20 45Z') +
    fill('#2f8fc0', 'M30 44Q34 39 50 39T70 44Q64 48 50 48T30 44Z') +
    line(
      'M36 30Q28 22 36 16T34 4M52 30Q44 22 52 16T50 4M68 30Q60 22 68 16T66 4',
      stone,
      4,
    ),
} satisfies Drawings

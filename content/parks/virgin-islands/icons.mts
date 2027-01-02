import {
  cactus,
  cream,
  fill,
  ink,
  land,
  leaf,
  line,
  picnicTable,
  sand,
  sea,
  snow,
  stone,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'trunk-bay':
    sea(40) +
    fill(leaf, 'M54 42Q58 22 72 26 86 18 92 42Z') +
    fill(sand, 'M3 55V46Q24 36 48 55Z') +
    line('M16 48Q20 30 30 18', wood, 5) +
    fill(
      leaf,
      'M30 18Q14 8 8 22 18 18 30 18 40 14 48 24 48 6 30 18ZM30 18Q26 4 36 4 38 12 30 18Z',
    ),
  'cinnamon-bay-beach':
    fill(leaf, 'M3 30Q24 10 50 22T97 14V34H3Z') +
    fill(water, 'M3 42V32H97V42Z') +
    fill(sand, 'M3 55V40Q50 34 97 40V55Z') +
    fill('#e59a6c', 'M28 52L50 22 76 52Z') +
    fill(ink, 'M44 52L50 34 58 52Z'),
  'maho-beach':
    fill(water, 'M3 10Q50 4 97 10V55H3Z') +
    fill(cactus, 'M28 32Q32 16 50 16T74 32Q68 42 50 42T28 32Z') +
    fill(
      leaf,
      'M74 28Q86 22 90 30 86 38 74 34ZM36 40L24 50 30 36ZM62 40L74 52 70 36ZM34 20L20 10 42 17Z',
    ) +
    line('M42 20L46 30 40 39M58 18L56 30 62 39M46 30H56') +
    line('M10 54V46M16 54V42M88 54V44M82 54V48', leaf, 3),
  'hawksnest-beach':
    sea(44) +
    fill(sand, 'M3 55Q50 38 97 50V55Z') +
    line('M26 50V28M74 50V28', wood, 5) +
    fill(wood, 'M16 30L50 10 84 30Z') +
    picnicTable(50, 50, 26),
  'annaburg-sugar-plantation':
    land(48) +
    fill(stone, 'M26 53L34 18H62L70 53Z') +
    fill(ink, 'M42 53V40Q48 32 54 40V53Z') +
    line('M38 26H46M52 32H60M34 38H38M60 44H64') +
    line('M34 18L40 12 46 18 52 10 58 18') +
    line('M84 52V24M90 52V30M84 32L78 24M90 38L96 30', cactus, 4),
  'francis-bay':
    fill(leaf, 'M3 26Q30 8 97 20V30H3Z') +
    sea(28) +
    fill(snow, 'M12 42H64L56 52H22Z') +
    line('M38 42V8', ink, 3) +
    fill(cream, 'M42 36V10L66 36Z') +
    fill(cactus, 'M74 48Q82 38 92 46L96 44 95 50 78 52Z'),
  'salt-pond-bay':
    fill(water, 'M3 30V16H97V30Z') +
    fill(sand, 'M3 55V28Q50 22 97 28V55Z') +
    fill('#ef9aa6', 'M14 42Q20 32 50 34T88 44Q76 54 46 52T14 42Z') +
    fill(snow, 'M26 46L32 38 38 46ZM44 48L52 38 60 48ZM64 47L70 40 76 47Z') +
    line('M90 28V12M84 22V16H90M90 18H96V12', cactus, 4),
} satisfies Drawings

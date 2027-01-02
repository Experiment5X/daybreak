import {
  bark,
  cactus,
  crown,
  deep,
  fill,
  land,
  leaf,
  line,
  meadow,
  paleBark,
  sea,
  stone,
  trunk,
  water,
  wood,
  type Drawings,
} from '../../../src/shapes.mts'
export default {
  'start-of-the-boardwalk':
    fill(leaf, 'M3 44V14Q24 4 50 10T97 14V44Z') +
    fill(meadow, 'M3 55V40H97V55Z') +
    fill(paleBark, 'M22 55L44 32H56L78 55Z') +
    line('M40 37H60M35 43H65M29 49H71') +
    line(
      'M14 46V30M30 38V24M86 46V30M70 38V24M14 32L30 26M86 32L70 26',
      wood,
      3.5,
    ),
  'congaree-self-guided-boardwalk-tour-stop-1':
    land(48) +
    crown(50, 30, 42, 26, cactus) +
    trunk(50, 53, 15, 34, stone) +
    line('M44 28L34 18M56 28L68 18'),
  'congaree-self-guided-boardwalk-tour-stop-5':
    land(48) +
    line('M14 53V10M28 53V16M42 53V6M56 53V12M70 53V8M84 53V16', cactus, 4) +
    fill(
      leaf,
      'M14 20Q24 10 30 14 24 22 14 20ZM28 30Q18 20 14 26 20 34 28 30ZM42 16Q52 6 58 10 52 20 42 16ZM56 34Q46 24 42 30 46 38 56 34ZM70 20Q82 10 88 14 82 24 70 20ZM84 36Q74 28 70 34 76 42 84 36ZM42 42Q32 34 28 40 34 46 42 42ZM70 44Q80 34 86 42 78 48 70 44Z',
    ),
  'congaree-self-guided-boardwalk-tour-stop-10':
    fill(leaf, 'M3 30V12Q20 4 36 12 50 2 66 12 82 4 97 14V30Z') +
    sea(28, deep) +
    fill(cactus, 'M28 46Q34 34 52 35 68 38 72 46Z') +
    fill(meadow, 'M70 44Q74 34 84 36 90 42 80 46Z') +
    line('M20 48H84', wood, 5),
  'congaree-self-guided-boardwalk-tour-stop-15':
    land(48) +
    fill(bark, 'M14 50V26Q14 20 22 20H24L28 10H38L42 20H44Q52 20 52 26V50Z') +
    line('M34 10Q38 5 54 8 70 10 70 24M14 30H52') +
    fill(stone, 'M58 50V24H84V50Z') +
    line('M58 32H84M58 42H84'),
  'congaree-self-guided-boardwalk-tour-stop-20':
    fill(water, 'M3 55V44H97V55Z') +
    fill(leaf, 'M10 22Q24 2 50 6 78 2 90 22 70 28 50 24 30 28 10 22Z') +
    fill(
      bark,
      'M28 50Q42 40 43 20H57Q58 40 72 50 60 48 56 50 50 46 44 50 38 47 28 50Z',
    ) +
    line('M48 26V44M53 30V42') +
    fill(bark, 'M16 50L19 40 22 50ZM80 50L83 38 87 50Z'),
} satisfies Drawings

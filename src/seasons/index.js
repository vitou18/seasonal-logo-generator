import original from './original.js';
import newYear from './new-year.js';
import khmerNewYear from './khmer-new-year.js';
import chineseNewYear from './chinese-new-year.js';
import pchumBen from './pchum-ben.js';
import waterFestival from './water-festival.js';
import christmas from './christmas.js';
import birthday from './birthday.js';

// To add a season: create a file in this folder like the others and list it here.
export const SEASONS = [original, newYear, chineseNewYear, khmerNewYear, pchumBen, waterFestival, christmas, birthday];

// Short names you can type on the command line.
export const ALIASES = {
  ny: 'new-year', newyear: 'new-year',
  cny: 'chinese-new-year', chinese: 'chinese-new-year', lunar: 'chinese-new-year',
  khmer: 'khmer-new-year', knewyear: 'khmer-new-year', kny: 'khmer-new-year',
  pchum: 'pchum-ben', pchumben: 'pchum-ben', phcumben: 'pchum-ben',
  water: 'water-festival', bonomtouk: 'water-festival', 'bon-om-touk': 'water-festival',
  xmas: 'christmas',
  bday: 'birthday', hbd: 'birthday',
  default: 'original', plain: 'original', logo: 'original', base: 'original',
};

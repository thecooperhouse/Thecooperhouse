const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const output = JSON.parse(fs.readFileSync(path.join(__dirname, 'outputs-2026-12-28.json'), 'utf8'));

function getConst(page, name) {
  const match = page.match(new RegExp(`const ${name} = (.*);`));
  assert(match, `Missing ${name}`);
  return JSON.parse(match[1]);
}
function setConst(page, name, value) {
  const re = new RegExp(`const ${name} = .*;`);
  assert(re.test(page), `Missing ${name}`);
  return page.replace(re, `const ${name} = ${JSON.stringify(value)};`);
}
function replaceExact(page, before, after) {
  assert(page.includes(before), `Missing expected text: ${before.slice(0, 160)}`);
  return page.replace(before, after);
}
function replaceOne(page, re, after, label) {
  assert(re.test(page), `Missing ${label}`);
  return page.replace(re, after);
}

const f1News = [
  {tag:'confirmed',title:'Ferrari begin search for a new Team Principal',body:'Ferrari accepted Fred Vasseur’s resignation with immediate effect on 14 December. Chief Executive Benedetto Vigna has taken interim responsibility, and the team says it will consider internal and external candidates before the 2027 championship begins.',src:'https://www.formula1.com/en/latest/article/ferrari-announce-shock-resignation-of-vasseur-as-team-principal.6sDbGd3CnEIpptINL4jMUw',srcNote:'Official Formula 1 report citing Ferrari · published 14 December; rechecked 28 December 2026'},
  {tag:'confirmed',title:'Ferrari names its 2027 car and launch date',body:'Ferrari says its 2027 challenger will be called the SF-27 and will be unveiled at Maranello on 17 February, alongside the Formula 1 season-launch activity in Milan.',src:'https://www.formula1.com/en/latest/article/ferrari-ceo-benedetto-vigna-reveals-launch-date-and-name-of-2027-challenger.1NgILRLBj14c3CQuhAiMQk',srcNote:'Official Formula 1 report · published 16 December; rechecked 28 December 2026'},
  {tag:'confirmed',title:'Alpine sets Milan launch and welcomes Gucci as title partner',body:'Alpine will unveil the A527 livery in Milan on 17 February and race under the Gucci Racing Alpine name in 2027. The official announcement also confirms its continuing driver line-up and senior management roles.',src:'https://www.formula1.com/en/latest/article/alpine-announce-2027-season-launch-date-as-they-welcome-gucci-as-title-partner.4L2GWWhQCgY6lv0jqrvBZB',srcNote:'Official Formula 1 report · published 23 December; checked 28 December 2026'}
];
const motoNews = [
  {tag:'confirmed',title:'Trackhouse confirms Manuel Gonzalez for 2027',body:'Trackhouse Racing has confirmed that the reigning Moto2 champion will step up to its MotoGP team for 2027, taking its newly vacant seat. MotoGP says the announcement completes the grid after the late rider-market changes.',src:'https://www.motogp.com/en/news/2026/08/27/guevara-joins-prima-pramac-yamaha-motogp-for-2027',srcNote:'Official MotoGP and Trackhouse announcement · published 23 December; checked 28 December 2026'},
  {tag:'confirmed',title:'MotoGP confirms 2027 start times and weekend format',body:'MotoGP has published the revised 2027 schedule: Sprint qualifying moves to Friday, the Sprint is set for Saturday afternoon, Sunday warm-up is removed and the Grand Prix starts later. Exact Brisbane conversions will accompany next season’s event listings.',src:'https://www.motogp.com/en/news/2026/12/11/motogp-confirms-official-grand-prix-start-times-for-2027/1269961',srcNote:'Official MotoGP announcement · published 11 December; rechecked 28 December 2026'},
  {tag:'confirmed',title:'The 850cc era begins with the Valencia test',body:'MotoGP reports that manufacturers have begun track testing the 2027 850cc machinery, reduced-aerodynamics rules, new Pirelli tyres and the ban on ride-height devices. The Valencia running was a technical test, not a points-scoring event.',src:'https://www.motogp.com/en/news/2026/12/04/el-nuevo-reglamento-tecnico-de-motogp-debuta-por-todo-lo-alto-en-valencia/1269958',srcNote:'Official MotoGP report · published 4 December; rechecked 28 December 2026'}
];

let page = fs.readFileSync(pagePath, 'utf8');
assert(page.includes('updated 21 December 2026 · v28'));

const f1Races = getConst(page, 'F1_RACES');
const f1Final = f1Races.find(r => r.event_id === 'f1:2026:abu-dhabi:r23');
assert(f1Final);
f1Final.checked_at = '28 December 2026';

const motoRaces = getConst(page, 'MOTO_RACES');
const motoFinal = motoRaces.find(r => r.event_id === 'moto:2026:valencia:r22');
assert(motoFinal);
motoFinal.checked_at = '28 December 2026';

page = setConst(page, 'F1_RACES', f1Races);
page = setConst(page, 'MOTO_RACES', motoRaces);
page = setConst(page, 'F1_NEWS', f1News);
page = setConst(page, 'MOTO_NEWS', motoNews);
page = setConst(page, 'FORECAST', output);

page = replaceExact(page,
  '<div class="kicker">Points board · 2026 season · updated 21 December 2026 · v28 · official results reconciled · model recalculated</div>',
  '<div class="kicker">Points board · 2026 season · updated 28 December 2026 · v29 · official results reconciled · model recalculated</div>');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/fisichella-silverstone-2007-20261221\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/webber-singapore-2010-20261228.jpg" alt="Mark Webber driving the Red Bull RB6 during the 2010 Singapore Grand Prix" width="960" height="640" decoding="async"><figcaption><strong>Archive photo · Mark Webber, Singapore Grand Prix, 2010.</strong><br>Photo © LG전자 / LGEPR / <a href="https://commons.wikimedia.org/wiki/File:Mark_Webber_-_Red_Bull_RB6_-_2010_Singapore_Grand_Prix,_race.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'F1 photo');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/motogp-cota-2018-20261221\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/marquez-teruel-2020-20261228.jpg" alt="Álex Márquez riding a Repsol Honda at the 2020 Teruel Grand Prix" width="960" height="640" decoding="async" loading="lazy"><figcaption><strong>Archive photo · Álex Márquez, Teruel Grand Prix at MotorLand Aragón, 2020.</strong><br>Photo © Box Repsol / <a href="https://commons.wikimedia.org/wiki/File:%C3%81lex_M%C3%A1rquez_2020_Teruel.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'MotoGP photo');

page = page
  .replaceAll('Final standings rechecked 21 December 2026', 'Final standings rechecked 28 December 2026')
  .replaceAll('Final calendar status rechecked 21 December.', 'Final calendar status rechecked 28 December.')
  .replaceAll('News checked: 21 December 2026.', 'News checked: 28 December 2026.')
  .replaceAll('Experimental model · calculated 21 December 2026.', 'Experimental model · calculated 28 December 2026.')
  .replaceAll('model/inputs-2026-12-21.json', 'model/inputs-2026-12-28.json')
  .replaceAll('model/outputs-2026-12-21.json', 'model/outputs-2026-12-28.json')
  .replace("${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 21 December 2026':'Previously verified source'}", "${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 28 December 2026':'Previously verified source'}")
  .replaceAll('Official timetable</a> · checked 21 December 2026', 'Official timetable</a> · checked 28 December 2026')
  .replaceAll('Official calendar</a> · checked 21 December 2026', 'Official calendar</a> · checked 28 December 2026');

page = replaceExact(page,
  '<p><strong>Checked 21 December 2026 · v28.</strong> Rechecked both completed championships, final classifications and calendars, refreshed confirmed 2027 personnel and launch news, replaced both archive photographs and reran the two recorded championship calculations. Existing event-specific spoiler protection remains in place.</p>',
  '<p><strong>Checked 28 December 2026 · v29.</strong> Rechecked both completed championships, final classifications and calendars, refreshed confirmed 2027 team and rider news, replaced both archive photographs and reran the two recorded championship calculations. The FIA web table still omitted the finale, so the final FIA championship-points document remains the standings source. Existing event-specific spoiler protection remains in place.</p>');
page = replaceExact(page,
  '<p><a href="index-v27-2026-12-21-before-maintenance.html">Previous edition · v27 · 14 December 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>',
  '<p><a href="index-v28-2026-12-28-before-maintenance.html">Previous edition · v28 · 21 December 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>');
page = replaceExact(page,
  '<p>Probabilities were recalculated on 21 December 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; both seasons have zero remaining points because their 2026 calendars are complete.</p>',
  '<p>Probabilities were recalculated on 28 December 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; both seasons have zero remaining points because their 2026 calendars are complete.</p>');

assert(page.includes('updated 28 December 2026 · v29'));
assert(page.includes('index-v28-2026-12-28-before-maintenance.html'));
assert(page.includes('Ferrari begin search for a new Team Principal'));
assert(page.includes('Alpine sets Milan launch and welcomes Gucci as title partner'));
assert(page.includes('Trackhouse confirms Manuel Gonzalez for 2027'));
assert(!page.includes('News checked: 21 December 2026.'));
fs.writeFileSync(pagePath, page);
console.log(`Updated ${pagePath}`);

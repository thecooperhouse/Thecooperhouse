const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const output = JSON.parse(fs.readFileSync(path.join(__dirname, 'outputs-2026-12-21.json'), 'utf8'));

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
  {tag:'confirmed',title:'Ferrari begin search for a new Team Principal',body:'Ferrari accepted Fred Vasseur’s resignation with immediate effect on 14 December. Chief Executive Benedetto Vigna has taken interim responsibility, and the team says it will consider internal and external candidates before the 2027 championship begins.',src:'https://www.formula1.com/en/latest/article/ferrari-announce-shock-resignation-of-vasseur-as-team-principal.6sDbGd3CnEIpptINL4jMUw',srcNote:'Official Formula 1 report citing Ferrari · published 14 December; checked 21 December 2026'},
  {tag:'confirmed',title:'Ferrari names its 2027 car and launch date',body:'Ferrari says its 2027 challenger will be called the SF-27 and will be unveiled at Maranello on 17 February, alongside the Formula 1 season-launch activity in Milan.',src:'https://www.formula1.com/en/latest/article/ferrari-ceo-benedetto-vigna-reveals-launch-date-and-name-of-2027-challenger.1NgILRLBj14c3CQuhAiMQk',srcNote:'Official Formula 1 report · published 16 December; checked 21 December 2026'},
  {tag:'confirmed',title:'Williams sets its 2027 reveal for 8 February',body:'Williams will reveal the FW50 livery in London on 8 February as part of its 50th-anniversary programme. The team’s official announcement lists its continuing driver pairing and a public heritage exhibition later that month.',src:'https://www.formula1.com/en/latest/article/williams-announce-2027-season-launch-and-livery-reveal-date.LNfEmk6vVetEm3hsBmtfK',srcNote:'Official Formula 1 report · published 15 December; checked 21 December 2026'}
];
const motoNews = [
  {tag:'confirmed',title:'Ducati confirms a new 2027 factory rider pairing',body:'Ducati Corse has confirmed that Raúl Fernández will join Pedro Acosta at the Ducati Lenovo Team for the 2027 and 2028 MotoGP seasons. Trackhouse agreed to release Fernández for the move; its second 2027 rider is not yet confirmed.',src:'https://mediahouse.ducati.com/raul-fernandez-to-be-pedro-acostas-teammate-at-the-ducati-lenovo-team-for-the-2027-and-2028-seasons/?country=pt&lang=oci',srcNote:'Official Ducati Corse announcement · published 17 December; checked 21 December 2026'},
  {tag:'confirmed',title:'MotoGP confirms 2027 start times and weekend format',body:'MotoGP has published the revised 2027 schedule: Sprint qualifying moves to Friday, the Sprint is set for Saturday afternoon, Sunday warm-up is removed and the Grand Prix starts later. Exact Brisbane conversions will accompany next season’s event listings.',src:'https://www.motogp.com/en/news/2026/12/11/motogp-confirms-official-grand-prix-start-times-for-2027/1269961',srcNote:'Official MotoGP announcement · published 11 December; rechecked 21 December 2026'},
  {tag:'confirmed',title:'The 850cc era begins with the Valencia test',body:'MotoGP reports that manufacturers have begun track testing the 2027 850cc machinery, reduced-aerodynamics rules, new Pirelli tyres and the ban on ride-height devices. The Valencia running was a technical test, not a points-scoring event.',src:'https://www.motogp.com/en/news/2026/12/04/el-nuevo-reglamento-tecnico-de-motogp-debuta-por-todo-lo-alto-en-valencia/1269958',srcNote:'Official MotoGP report · published 4 December; rechecked 21 December 2026'}
];

let page = fs.readFileSync(pagePath, 'utf8');
assert(page.includes('updated 14 December 2026 · v27'));

const f1Races = getConst(page, 'F1_RACES');
const f1Final = f1Races.find(r => r.event_id === 'f1:2026:abu-dhabi:r23');
assert(f1Final);
f1Final.checked_at = '21 December 2026';

const motoRaces = getConst(page, 'MOTO_RACES');
const motoFinal = motoRaces.find(r => r.event_id === 'moto:2026:valencia:r22');
assert(motoFinal);
motoFinal.checked_at = '21 December 2026';

page = setConst(page, 'F1_RACES', f1Races);
page = setConst(page, 'MOTO_RACES', motoRaces);
page = setConst(page, 'F1_NEWS', f1News);
page = setConst(page, 'MOTO_NEWS', motoNews);
page = setConst(page, 'FORECAST', output);

page = replaceExact(page,
  '<div class="kicker">Points board · 2026 season · updated 14 December 2026 · v27 · official results reconciled · model recalculated</div>',
  '<div class="kicker">Points board · 2026 season · updated 21 December 2026 · v28 · official results reconciled · model recalculated</div>');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/russell-silverstone-2024-20261214\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/fisichella-silverstone-2007-20261221.jpg" alt="Giancarlo Fisichella driving a Renault at the 2007 British Grand Prix at Silverstone" width="960" height="643" decoding="async"><figcaption><strong>Archive photo · Giancarlo Fisichella, British Grand Prix at Silverstone, 2007.</strong><br>Photo © Martin Pettitt / <a href="https://commons.wikimedia.org/wiki/File:Giancarlo_Fisichella_2007_Britain.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'F1 photo');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/marquez-pack-brno-2019-20261214\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/motogp-cota-2018-20261221.jpg" alt="A MotoGP rider on track at the 2018 Grand Prix of the Americas at Circuit of the Americas" width="960" height="720" decoding="async" loading="lazy"><figcaption><strong>Archive photo · MotoGP, Grand Prix of the Americas at COTA, 2018.</strong><br>Photo © John Feinberg / J. Feinberg Photography / <a href="https://commons.wikimedia.org/wiki/File:MotoGP_2018_at_COTA_(41637572091).jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'MotoGP photo');

page = page
  .replaceAll('Final standings rechecked 14 December 2026', 'Final standings rechecked 21 December 2026')
  .replaceAll('Final calendar status rechecked 14 December.', 'Final calendar status rechecked 21 December.')
  .replaceAll('News checked: 14 December 2026.', 'News checked: 21 December 2026.')
  .replaceAll('Experimental model · calculated 14 December 2026.', 'Experimental model · calculated 21 December 2026.')
  .replaceAll('model/inputs-2026-12-14.json', 'model/inputs-2026-12-21.json')
  .replaceAll('model/outputs-2026-12-14.json', 'model/outputs-2026-12-21.json')
  .replace("${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 14 December 2026':'Previously verified source'}", "${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 21 December 2026':'Previously verified source'}")
  .replaceAll('Official timetable</a> · checked 14 December 2026', 'Official timetable</a> · checked 21 December 2026')
  .replaceAll('Official calendar</a> · checked 14 December 2026', 'Official calendar</a> · checked 21 December 2026');

page = replaceExact(page,
  '<p><strong>Checked 14 December 2026 · v27.</strong> Finalised the post-season FIA review status without changing the published tables, rechecked both completed championships and calendars, refreshed official next-season news, replaced both archive photographs and reran the two recorded championship calculations. Existing event-specific spoiler protection remains in place.</p>',
  '<p><strong>Checked 21 December 2026 · v28.</strong> Rechecked both completed championships, final classifications and calendars, refreshed confirmed 2027 personnel and launch news, replaced both archive photographs and reran the two recorded championship calculations. Existing event-specific spoiler protection remains in place.</p>');
page = replaceExact(page,
  '<p><a href="index-v26-2026-12-14-before-maintenance.html">Previous edition · v26 · 7 December 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>',
  '<p><a href="index-v27-2026-12-21-before-maintenance.html">Previous edition · v27 · 14 December 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>');
page = replaceExact(page,
  '<p>Probabilities were recalculated on 14 December 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; both seasons have zero remaining points because their 2026 calendars are complete.</p>',
  '<p>Probabilities were recalculated on 21 December 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; both seasons have zero remaining points because their 2026 calendars are complete.</p>');

assert(page.includes('updated 21 December 2026 · v28'));
assert(page.includes('index-v27-2026-12-21-before-maintenance.html'));
assert(page.includes('Ferrari begin search for a new Team Principal'));
assert(page.includes('Ducati confirms a new 2027 factory rider pairing'));
assert(!page.includes('News checked: 14 December 2026.'));
fs.writeFileSync(pagePath, page);
console.log(`Updated ${pagePath}`);

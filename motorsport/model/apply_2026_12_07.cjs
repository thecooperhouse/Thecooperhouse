const fs = require('fs');
const path = require('path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const input = JSON.parse(fs.readFileSync(path.join(__dirname, 'inputs-2026-12-07.json'), 'utf8'));
const output = JSON.parse(fs.readFileSync(path.join(__dirname, 'outputs-2026-12-07.json'), 'utf8'));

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
  assert(page.includes(before), `Missing expected text: ${before.slice(0, 140)}`);
  return page.replace(before, after);
}
function replaceOne(page, re, after, label) {
  const matches = page.match(re);
  assert(matches, `Missing ${label}`);
  return page.replace(re, after);
}

const inputRound = input.f1.rounds.at(-1);
assert.equal(inputRound.round, 23);
const f1Round = {
  rd:23,gp:'Abu Dhabi GP',circuit:'Yas Marina Circuit',date:'6 Dec',season:2026,
  event_id:'f1:2026:abu-dhabi:r23',checked_at:'7 December 2026',
  sources:[
    ['FIA final classification',inputRound.race.source_url],
    ['Official race result','https://www.formula1.com/en/results/2026/races/1302/abu-dhabi/race-result'],
    ['Official fastest laps','https://www.formula1.com/en/results/2026/races/1302/abu-dhabi/fastest-laps'],
    ['FIA championship points','https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf'],
    ['FIA Car 1 penalty decision','https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_infringement_-_car_1_-_leaving_the_track_and_gaining_an_advantage.pdf'],
    ['Official race report','https://www.formula1.com/en/latest/article/verstappen-storms-to-sensational-victory-over-piastri-in-abu-dhabi-thriller.4tjWMYdxUNZVi4Rh1DttkW'],
    ['Official circuit record','https://www.formula1.com/en/racing/2026/united-arab-emirates']
  ],
  race:{
    podium:inputRound.race.entries.slice(0,3).map(e=>[e.name,e.team,e.status]),
    classification:inputRound.race.entries,
    fl:inputRound.race.verified_fastest_lap
  },
  records:[{label:'Official circuit race-lap record',t:'1:25.637',who:'Kevin Magnussen',ev:'2024'}],
  note:'This is the FIA final classification published on 6 December. Lawson received a five-second track-limits penalty and Norris a five-second penalty for leaving the track and gaining a lasting advantage. The order and championship tables remain subject to McLaren’s notice of intention to appeal Stewards’ Document 62. The 2026 GP fastest lap is distinct from the historical circuit race-lap record.'
};

const f1News = [
  {tag:'confirmed',title:'Final classification published with an appeal notice',body:'The FIA issued the 58-lap classification, two five-second penalties and the championship-points sheet on 6 December. Both official documents say the published order remains subject to McLaren’s notice of intention to appeal the Car 1 decision; no later official outcome had been published when this edition was checked.',src:'https://www.fia.com/documents/motorsport-safety-general/event/Abu%20Dhabi%20Grand%20Prix',srcNote:'FIA official event documents · published 6 December; checked 7 December 2026'},
  {tag:'confirmed',title:'Season finale report completes the sporting account',body:'Formula 1’s official report describes the strategy changes and late passes that decided the season’s final Grand Prix. Classification, points and penalties on this dashboard come from the later FIA sheets rather than the earlier narrative order.',src:'https://www.formula1.com/en/latest/article/verstappen-storms-to-sensational-victory-over-piastri-in-abu-dhabi-thriller.4tjWMYdxUNZVi4Rh1DttkW',srcNote:'Official Formula 1 report · published 6 December; checked 7 December 2026'},
  {tag:'confirmed',title:'The 2027 Formula 1 calendar is confirmed',body:'Formula 1 and the FIA list 24 Grands Prix and ten Sprint events for 2027, with pre-season testing in Bahrain before the opening round. These dates are a next-season preview and do not alter the completed 2026 tables.',src:'https://www.formula1.com/en/latest/article/formula1-reveals-calendar-for-2027-season-with-10-sprint-events.5J8ePLyjRuMyWEIDNUKgY4',srcNote:'Official Formula 1 announcement · published 16 September; rechecked 7 December 2026'}
];
const motoNews = [
  {tag:'confirmed',title:'Valencia test opens the 850cc era',body:'MotoGP’s official test report records the first full day of 2027 machinery, tyres and rider combinations at Valencia. It is a test result, not a championship session, and therefore does not change the final 2026 standings.',src:'https://www.motogp.com/en/news/2026/12/01/quartararo-fastest-on-honda-debut-as-motogp-makes-850cc-history/1269553',srcNote:'Official MotoGP test report · published 1 December; checked 7 December 2026'},
  {tag:'confirmed',title:'Teams discuss MotoGP’s longer-term direction',body:'MotoGP says senior representatives from all eleven teams met in Valencia to review 2026 and discuss fan experience, event scheduling, content and collaboration for 2027 and beyond. The announcement reports areas of discussion, not final rule changes.',src:'https://www.motogp.com/en/news/2026/12/01/motogp-and-teams-meet-in-valencia-to-discuss-long-term-vision/1269551',srcNote:'Official MotoGP communication · published 1 December; checked 7 December 2026'},
  {tag:'confirmed',title:'The 2027 calendar is published',body:'MotoGP’s official schedule lists 22 Grands Prix across five continents, beginning in Thailand in March and ending at Valencia in November. The page also identifies the new Buenos Aires and Adelaide venues.',src:'https://www.motogp.com/en/news/2026/07/03/kalender-motogp-2027-resmi-diumumkan/1092589',srcNote:'Official MotoGP calendar announcement · published 25 September; rechecked 7 December 2026'}
];

let page = fs.readFileSync(pagePath, 'utf8');
assert(page.includes('updated 30 November 2026 · v25'));
const f1Races = getConst(page, 'F1_RACES');
assert.equal(f1Races.at(-1).rd, 22);
f1Races.push(f1Round);
page = setConst(page, 'F1_STANDINGS', input.f1.standings);
page = setConst(page, 'F1_CONSTRUCTORS', input.f1.constructors);
page = setConst(page, 'MOTO_STANDINGS', input.moto.standings);
page = setConst(page, 'F1_RACES', f1Races);
page = setConst(page, 'F1_CALENDAR', input.f1.remaining_calendar);
page = setConst(page, 'MOTO_CALENDAR', input.moto.remaining_calendar);
page = setConst(page, 'F1_NEWS', f1News);
page = setConst(page, 'MOTO_NEWS', motoNews);
page = setConst(page, 'SESSIONS', input.viewing_times.sessions);
page = setConst(page, 'SESSION_SOURCES', input.viewing_times.sources);
page = setConst(page, 'FORECAST', output);

page = replaceExact(page,
  '<div class="kicker">Points board · 2026 season · updated 30 November 2026 · v25 · official results reconciled · model recalculated</div>',
  '<div class="kicker">Points board · 2026 season · updated 7 December 2026 · v26 · official results reconciled · model recalculated</div>');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/bottas-singapore-2024-20261130\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/piastri-silverstone-2024-20261207.jpg" alt="Oscar Piastri driving a McLaren at the 2024 British Grand Prix at Silverstone" width="960" height="553" decoding="async"><figcaption><strong>Archive photo · Oscar Piastri, British Grand Prix at Silverstone, 2024.</strong><br>Photo © Jen Ross / <a href="https://commons.wikimedia.org/wiki/File:2024_British_Grand_Prix,_Piastri_(1).jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'F1 photo');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/marquez-motegi-2018-20261130\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/binder-bradl-valencia-2020-20261207.jpg" alt="Brad Binder followed by Stefan Bradl during the 2020 European Grand Prix at Valencia" width="960" height="640" decoding="async" loading="lazy"><figcaption><strong>Archive photo · Brad Binder and Stefan Bradl, European Grand Prix at Valencia, 2020.</strong><br>Photo © Box Repsol / <a href="https://commons.wikimedia.org/wiki/File:Brad_Binder_and_Stefan_Bradl_2020_Europe.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'MotoGP photo');

page = replaceExact(page,
  '<p class="source-line">Standings checked 30 November 2026 against the FIA round-22 <a href="https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_championship_points.pdf">championship-points sheet</a>, <a href="https://www.formula1.com/en/results/2026/drivers">official driver table</a> and <a href="https://www.formula1.com/en/results/2026/team">official team table</a>. Driver and constructor totals both equal 2,438 points; equal-point order follows the official table.</p>',
  '<p class="source-line">Final standings checked 7 December 2026 against the FIA round-23 <a href="https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf">championship-points sheet</a>, <a href="https://www.formula1.com/en/results/2026/drivers">official driver table</a> and <a href="https://www.formula1.com/en/results/2026/team">official team table</a>. Driver and constructor totals both equal 2,539 points; official countback order is preserved. The published order remains subject to McLaren’s notice of intention to appeal Stewards’ Document 62.</p>');
page = replaceExact(page,
  '<p class="source-line">Final standings checked 30 November 2026 against MotoGP’s official <a href="https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship">riders’ championship table</a> and the complete Valencia Sprint and GP sheets. GP and Sprint points total 4,016; official countback order is preserved, and substitutes and wildcards needed to reconcile the season remain shown.</p>',
  '<p class="source-line">Final standings rechecked 7 December 2026 against MotoGP’s official <a href="https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship">riders’ championship table</a> and the complete Valencia Sprint and GP sheets. GP and Sprint points total 4,016; official countback order is preserved, and substitutes and wildcards needed to reconcile the season remain shown.</p>');
page = replaceExact(page,
  '<p class="cal-foot"><span class="sprint-chip">S</span>= sprint weekend. One Grand Prix remains. Calendar checked against the official 2026 schedule on 30 November; the date is local to Abu Dhabi and the viewing times above use Brisbane AEST. The remaining round is counted in the calculation. <a href="https://www.formula1.com/en/racing/2026">Check the official F1 calendar</a> for changes.</p>',
  '<p class="cal-foot">The 2026 Formula 1 championship season is complete: no Grand Prix or Sprint remains. Final calendar status checked 7 December. <a href="https://www.formula1.com/en/racing/2026">Official Formula 1 calendar</a>.</p>');
page = replaceExact(page,
  '<p class="cal-foot">The 2026 MotoGP championship season is complete: no Grand Prix or Sprint remains. Final calendar status checked 30 November. <a href="https://www.motogp.com/en/calendar/2026">Official MotoGP calendar</a>.</p>',
  '<p class="cal-foot">The 2026 MotoGP championship season is complete: no Grand Prix or Sprint remains. Final calendar status rechecked 7 December. <a href="https://www.motogp.com/en/calendar/2026">Official MotoGP calendar</a>.</p>');
page = page.replaceAll(
  '<p class="news-foot">News checked: 30 November 2026. Stories stay hidden until the latest weekend is marked watched. Each concise original summary links directly to an official source; only confirmed items are included this week.</p>',
  '<p class="news-foot">News checked: 7 December 2026. Stories stay hidden until the latest weekend is marked watched. Each concise original summary links directly to an official source; confirmed facts and any unresolved official process are labelled.</p>');
page = replaceExact(page,
  '<p><strong>Checked 30 November 2026 · v25.</strong> Added each series’ newly completed weekend, complete official classifications and penalties, revised standings, final or remaining calendars, Brisbane viewing times, current sourced news, replacement photographs and recalculated championship analysis. Both new weekends start protected independently.</p>',
  '<p><strong>Checked 7 December 2026 · v26.</strong> Added the completed Formula 1 season finale, the FIA-published classifications, penalties and final tables, refreshed both series’ official news and calendar status, replaced both archive photographs and recalculated the two championship analyses. The new Formula 1 event starts protected independently; MotoGP keeps its existing Valencia protection.</p>');
page = replaceExact(page,
  '<p><a href="index-v24-2026-11-30-before-maintenance.html">Previous edition · v24 · 23 November 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>',
  '<p><a href="index-v25-2026-12-07-before-maintenance.html">Previous edition · v25 · 30 November 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>');
page = replaceExact(page,
  '<p>Probabilities were recalculated on 30 November 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; MotoGP has zero remaining points because its season is complete.</p>',
  '<p>Probabilities were recalculated on 7 December 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; both seasons have zero remaining points because their 2026 calendars are complete.</p>');

page = page
  .replaceAll('Experimental model · calculated 30 November 2026.', 'Experimental model · calculated 7 December 2026.')
  .replaceAll('model/inputs-2026-11-30.json', 'model/inputs-2026-12-07.json')
  .replaceAll('model/outputs-2026-11-30.json', 'model/outputs-2026-12-07.json')
  .replace("${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 30 November 2026':'Previously verified source'}", "${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 7 December 2026':'Previously verified source'}")
  .replaceAll('Official timetable</a> · checked 30 November 2026', 'Official timetable</a> · checked 7 December 2026')
  .replaceAll('Official calendar</a> · checked 30 November 2026', 'Official calendar</a> · checked 7 December 2026');

assert(page.includes('updated 7 December 2026 · v26'));
assert(page.includes('f1:2026:abu-dhabi:r23'));
assert(page.includes('index-v25-2026-12-07-before-maintenance.html'));
assert(page.includes('subject to McLaren’s notice of intention to appeal'));
fs.writeFileSync(pagePath, page);
console.log(`Updated ${pagePath}`);

const fs = require('fs');
const path = require('path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const input = JSON.parse(fs.readFileSync(path.join(__dirname, 'inputs-2026-11-30.json'), 'utf8'));
const output = JSON.parse(fs.readFileSync(path.join(__dirname, 'outputs-2026-11-30.json'), 'utf8'));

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
function motoDisplayEntry(e) {
  const status = e.status || (e.position === 1 ? e.time : `+${e.gap}`);
  return {name:e.name,team:e.team,position:e.position,points:e.points,classified:e.classified,laps:e.laps,status};
}

const f1InputRound = input.f1.rounds.at(-1);
const motoInputRound = input.moto.rounds.at(-1);
assert.equal(f1InputRound.round, 22);
assert.equal(motoInputRound.round, 22);

const f1Round = {
  rd:22,gp:'Qatar GP',circuit:'Lusail International Circuit',date:'29 Nov',season:2026,
  event_id:'f1:2026:qatar:r22',checked_at:'30 November 2026',
  sources:[
    ['FIA final classification',f1InputRound.race.source_url],
    ['Official race result','https://www.formula1.com/en/results/2026/races/1301/qatar/race-result'],
    ['Official fastest laps','https://www.formula1.com/en/results/2026/races/1301/qatar/fastest-laps'],
    ['FIA championship points','https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_championship_points.pdf'],
    ['Official race report','https://www.formula1.com/en/latest/article/antonelli-wins-qatar-grand-prix-as-car-damage-denies-mercedes-team-mate-russell-a-shot-at-victory.61oCN0LccWDDdxuxJJo8nT'],
    ['Official circuit record','https://www.formula1.com/en/racing/2026/qatar']
  ],
  race:{
    podium:f1InputRound.race.entries.slice(0,3).map(e=>[e.name,e.team,e.status]),
    classification:f1InputRound.race.entries,
    fl:f1InputRound.race.verified_fastest_lap
  },
  records:[{label:'Official circuit race-lap record',t:'1:22.384',who:'Lando Norris',ev:'2024'}],
  note:'The FIA final classification is shown in full. A separate Car 18 decision fined Aston Martin for an unsafe pit release but did not alter the order. The 2026 GP fastest lap is distinct from the historical circuit race-lap record.'
};

const motoSprint = motoInputRound.sprint.entries.map(motoDisplayEntry);
const motoRace = motoInputRound.race.entries.map(motoDisplayEntry);
const motoRound = {
  rd:22,gp:'Valencia GP',circuit:'Circuit Ricardo Tormo, Cheste',date:'28–29 Nov',season:2026,
  event_id:'moto:2026:valencia:r22',checked_at:'30 November 2026',
  sources:[
    ['Official Sprint classification',motoInputRound.sprint.source_url],
    ['Official GP classification',motoInputRound.race.source_url],
    ['Official GP result table','https://stats.motogp.com/en/gp-results'],
    ['Official Sprint report','https://www.motogp.com/en/news/2026/11/29/bezzecchi-menang-back-to-back-di-sprint-valencia-marc-marquez-dipenalti/1268367'],
    ['Official GP report','https://www.motogp.com/en/news/2026/07/30/1185490']
  ],
  sprint:{podium:motoSprint.slice(0,3).map(e=>[e.name,e.team,e.status]),classification:motoSprint,fl:motoInputRound.sprint.verified_fastest_lap},
  race:{podium:motoRace.slice(0,3).map(e=>[e.name,e.team,e.status]),classification:motoRace,fl:motoInputRound.race.verified_fastest_lap},
  records:[
    {label:'Official best GP race lap',t:'1:29.458',who:'Raúl Fernández',ev:'2026'},
    {label:'All-time lap record (qualifying)',t:'1:27.844',who:'Marco Bezzecchi',ev:'2026'}
  ],
  note:'The complete Sprint and GP classifications are shown. Marc Márquez served both long laps in the Sprint; Ogura completed a position-drop and Zarco a long-lap penalty in the GP. The Sprint lap, GP race-lap record and qualifying record are deliberately labelled separately.'
};

const f1News = [
  {tag:'confirmed',title:'Qatar classification and standings published',body:'The FIA final classification and championship-points document provide the complete race order and revised driver and constructor totals used in this update. A team fine in a separate pit-release decision did not change the sporting classification.',src:'https://www.fia.com/documents/motorsport-safety-general/event/Qatar%20Grand%20Prix',srcNote:'FIA official event documents · published 29 November; checked 30 November 2026'},
  {tag:'confirmed',title:'Abu Dhabi finale timetable confirmed',body:'Formula 1 lists the final weekend’s practice, qualifying and Grand Prix starts. The dashboard converts the official GST schedule to Brisbane AEST, including qualifying’s Sunday date rollover.',src:'https://www.formula1.com/en/latest/article/formula-1-etihad-airways-abu-dhabi-grand-prix-2026.5mmDojxBdiltjPgeIxAKOq',srcNote:'Official Formula 1 timetable · checked 30 November 2026; times remain subject to change'},
  {tag:'confirmed',title:'Qatar race report explains the decisive timing swing',body:'Formula 1’s report says debris damage and an attempted second-stop clean-up shaped the large gap between the leading cars. The result itself is taken from the final FIA classification rather than the narrative report.',src:'https://www.formula1.com/en/latest/article/antonelli-wins-qatar-grand-prix-as-car-damage-denies-mercedes-team-mate-russell-a-shot-at-victory.61oCN0LccWDDdxuxJJo8nT',srcNote:'Official Formula 1 report · published 29 November; checked 30 November 2026'}
];

const motoNews = [
  {tag:'confirmed',title:'Valencia classifications and final standings published',body:'MotoGP’s official Sprint and Grand Prix sheets supply the complete session orders, points and lap records, while the final championship table confirms every rider’s season total and countback order.',src:'https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship',srcNote:'Official MotoGP statistics · checked 30 November 2026'},
  {tag:'confirmed',title:'A major retirement is confirmed',body:'MotoGP confirmed during Valencia practice that Marc Márquez will retire at the end of 2026. The report identifies Valencia as his final race weekend; this is an official announcement, not earlier speculation.',src:'https://www.motogp.com/en/news/2026/07/27/1092589',srcNote:'Official MotoGP announcement · published 27 November; checked 30 November 2026'},
  {tag:'confirmed',title:'Valencia medical withdrawal was confirmed before the GP',body:'Gresini confirmed Álex Márquez was hospitalised with a severe bronchospasm and withdrew from Sunday’s Grand Prix. The official classification therefore does not list him as a starter.',src:'https://www.motogp.com/en/news/2026/11/29/alex-marquez-wird-den-grand-prix-von-valencia-am-sonntag-verpassen/1269080',srcNote:'Official MotoGP report of team announcement · published 29 November; checked 30 November 2026'}
];

let page = fs.readFileSync(pagePath, 'utf8');
if (page.includes('updated 30 November 2026 · v25')) {
  page = setConst(page, 'FORECAST', output);
  fs.writeFileSync(pagePath, page);
  console.log(`Refreshed embedded forecast in ${pagePath}`);
  process.exit(0);
}
assert(page.includes('updated 23 November 2026 · v24'));
const f1Races = getConst(page, 'F1_RACES');
const motoRaces = getConst(page, 'MOTO_RACES');
assert.equal(f1Races.at(-1).rd, 21);
assert.equal(motoRaces.at(-1).rd, 21);
f1Races.push(f1Round);
motoRaces.push(motoRound);

page = setConst(page, 'F1_STANDINGS', input.f1.standings);
page = setConst(page, 'F1_CONSTRUCTORS', input.f1.constructors);
page = setConst(page, 'MOTO_STANDINGS', input.moto.standings);
page = setConst(page, 'F1_RACES', f1Races);
page = setConst(page, 'MOTO_RACES', motoRaces);
page = setConst(page, 'F1_CALENDAR', input.f1.remaining_calendar);
page = setConst(page, 'MOTO_CALENDAR', input.moto.remaining_calendar);
page = setConst(page, 'F1_NEWS', f1News);
page = setConst(page, 'MOTO_NEWS', motoNews);
page = setConst(page, 'SESSIONS', input.viewing_times.sessions);
page = setConst(page, 'SESSION_SOURCES', input.viewing_times.sources);
page = setConst(page, 'FORECAST', output);

page = replaceExact(page,
  '<div class="kicker">Points board · 2026 season · updated 23 November 2026 · v24 · official results reconciled · model recalculated</div>',
  '<div class="kicker">Points board · 2026 season · updated 30 November 2026 · v25 · official results reconciled · model recalculated</div>');
page = replaceExact(page,
  '<figure class="archive-photo"><img src="photos/zhou-singapore-2024-20261123.jpg" alt="Zhou Guanyu driving a Sauber during practice at the 2024 Singapore Grand Prix" width="960" height="640" decoding="async"><figcaption><strong>Archive photo · Zhou Guanyu, Singapore Grand Prix practice, 2024.</strong><br>Photo © Henrikkoh333 / <a href="https://commons.wikimedia.org/wiki/File:Zhou_Guanyu_on_track,_Singapore_Grand_Prix_2024.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="license">Creative Commons Attribution 4.0 International (CC BY 4.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>',
  '<figure class="archive-photo"><img src="photos/bottas-singapore-2024-20261130.jpg" alt="Valtteri Bottas driving a Sauber during practice at the 2024 Singapore Grand Prix" width="960" height="640" decoding="async"><figcaption><strong>Archive photo · Valtteri Bottas, Singapore Grand Prix practice, 2024.</strong><br>Photo © Henrikkoh333 / <a href="https://commons.wikimedia.org/wiki/File:Valtteri_Bottas_on_track,_Singapore_Grand_Prix_2024.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="license">Creative Commons Attribution 4.0 International (CC BY 4.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>');
page = replaceExact(page,
  '<figure class="archive-photo"><img src="photos/dovizioso-fernandez-espargaro-catalunya-2022-20261123.jpg" alt="Andrea Dovizioso, Raúl Fernández and Pol Espargaró racing at the 2022 Catalan Grand Prix" width="960" height="640" decoding="async" loading="lazy"><figcaption><strong>Archive photo · Andrea Dovizioso, Raúl Fernández and Pol Espargaró, Catalan Grand Prix, 2022.</strong><br>Photo © Box Repsol / <a href="https://commons.wikimedia.org/wiki/File:Andrea_Dovizioso,_Ra%C3%BAl_Fern%C3%A1ndez_and_Pol_Espargar%C3%B3_2022_Catalunya.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>',
  '<figure class="archive-photo"><img src="photos/marquez-motegi-2018-20261130.jpg" alt="Marc Márquez wheelies across the finish after the 2018 Japanese Grand Prix at Motegi" width="960" height="640" decoding="async" loading="lazy"><figcaption><strong>Archive photo · Marc Márquez, Japanese Grand Prix at Motegi, 2018.</strong><br>Photo © Box Repsol / <a href="https://commons.wikimedia.org/wiki/File:Marc_M%C3%A1rquez_2018_Motegi.jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>');

page = replaceExact(page,
  '<p class="source-line">Standings checked 23 November 2026 against the FIA round-21 <a href="https://www.fia.com/system/files/decision-document/2026_las_vegas_grand_prix_-_championship_points.pdf">championship-points sheet</a>, <a href="https://www.formula1.com/en/results/2026/drivers">official driver table</a> and <a href="https://www.formula1.com/en/results/2026/team">official team table</a>. Driver and constructor totals both equal 2,337 points.</p>',
  '<p class="source-line">Standings checked 30 November 2026 against the FIA round-22 <a href="https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_championship_points.pdf">championship-points sheet</a>, <a href="https://www.formula1.com/en/results/2026/drivers">official driver table</a> and <a href="https://www.formula1.com/en/results/2026/team">official team table</a>. Driver and constructor totals both equal 2,438 points; equal-point order follows the official table.</p>');
page = replaceExact(page,
  '<p class="source-line">Standings checked 23 November 2026 against MotoGP’s official <a href="https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship">riders’ championship table</a> and the Portugal Sprint and GP sheets. GP and Sprint points total 3,827; substitutes and wildcards needed to reconcile the season, including zero-point entries, are shown.</p>',
  '<p class="source-line">Final standings checked 30 November 2026 against MotoGP’s official <a href="https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship">riders’ championship table</a> and the complete Valencia Sprint and GP sheets. GP and Sprint points total 4,016; official countback order is preserved, and substitutes and wildcards needed to reconcile the season remain shown.</p>');
page = replaceExact(page,
  '<p class="cal-foot"><span class="sprint-chip">S</span>= sprint weekend. Calendar checked against the official 2026 schedule on 23 November. Dates are local to the event; viewing times above use Brisbane AEST. Both listed rounds are counted in the calculations. <a href="https://www.formula1.com/en/racing/2026">Check the official F1 calendar</a> for changes.</p>',
  '<p class="cal-foot"><span class="sprint-chip">S</span>= sprint weekend. One Grand Prix remains. Calendar checked against the official 2026 schedule on 30 November; the date is local to Abu Dhabi and the viewing times above use Brisbane AEST. The remaining round is counted in the calculation. <a href="https://www.formula1.com/en/racing/2026">Check the official F1 calendar</a> for changes.</p>');
page = replaceExact(page,
  '<p class="cal-foot">The remaining Valencia round includes a Saturday Sprint. Its CET timetable above is converted to Brisbane AEST, including date rollovers. Calendar checked against the official 2026 schedule on 23 November. <a href="https://www.motogp.com/en/calendar/2026">Check the official MotoGP calendar</a> for changes.</p>',
  '<p class="cal-foot">The 2026 MotoGP championship season is complete: no Grand Prix or Sprint remains. Final calendar status checked 30 November. <a href="https://www.motogp.com/en/calendar/2026">Official MotoGP calendar</a>.</p>');
page = page.replaceAll(
  '<p class="news-foot">News checked: 23 November 2026. Stories stay hidden until the latest weekend is marked watched. Each original summary links directly to its source; only confirmed items are included this week.</p>',
  '<p class="news-foot">News checked: 30 November 2026. Stories stay hidden until the latest weekend is marked watched. Each concise original summary links directly to an official source; only confirmed items are included this week.</p>');

page = replaceExact(page,
  '<p><strong>Checked 23 November 2026 · v24.</strong> Added each series’ newly completed weekend, final or published official classifications, revised standings, remaining calendars, Brisbane viewing times, current sourced news, replacement photographs and recalculated championship analysis. The two new weekends start protected independently.</p>',
  '<p><strong>Checked 30 November 2026 · v25.</strong> Added each series’ newly completed weekend, complete official classifications and penalties, revised standings, final or remaining calendars, Brisbane viewing times, current sourced news, replacement photographs and recalculated championship analysis. Both new weekends start protected independently.</p>');
page = replaceExact(page,
  '<p><a href="index-v23-1-2026-11-23-before-maintenance.html">Previous edition · v23.1 · 17 November 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>',
  '<p><a href="index-v24-2026-11-30-before-maintenance.html">Previous edition · v24 · 23 November 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>');
page = replaceExact(page,
  '<p>Probabilities were recalculated on 23 November 2026 using 200,000 simulations per championship with recorded seeds. Both mathematical eligibility and maximum possible points are calculated separately from simulated chances; the model remains experimental with limited historical validation.</p>',
  '<p>Probabilities were recalculated on 30 November 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; MotoGP has zero remaining points because its season is complete.</p>');

page = page
  .replaceAll('Experimental model · calculated 23 November 2026.', 'Experimental model · calculated 30 November 2026.')
  .replaceAll('model/inputs-2026-11-23.json', 'model/inputs-2026-11-30.json')
  .replaceAll('model/outputs-2026-11-23.json', 'model/outputs-2026-11-30.json')
  .replace("${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 23 November 2026':'Previously verified source'}", "${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 30 November 2026':'Previously verified source'}")
  .replace('Official timetable</a> · checked 23 November 2026', 'Official timetable</a> · checked 30 November 2026')
  .replace("function renderCalendar(rows,id){document.getElementById(id).innerHTML=rows.map(r=>`<tr><td class=\"pos\">${r.rd}</td><td>${esc(r.gp)}${r.sprint?'<span class=\"sprint-chip\" aria-label=\"Sprint weekend\">S</span>':''}</td><td class=\"team\">${esc(r.circuit)}${r.note?`<div class=\"cal-note\">${esc(r.note)}</div>`:''}</td><td class=\"cal-date\">${esc(r.date)}</td></tr>`).join('');}", "function renderCalendar(rows,id){document.getElementById(id).innerHTML=rows.length?rows.map(r=>`<tr><td class=\"pos\">${r.rd}</td><td>${esc(r.gp)}${r.sprint?'<span class=\"sprint-chip\" aria-label=\"Sprint weekend\">S</span>':''}</td><td class=\"team\">${esc(r.circuit)}${r.note?`<div class=\"cal-note\">${esc(r.note)}</div>`:''}</td><td class=\"cal-date\">${esc(r.date)}</td></tr>`).join(''):'<tr><td colspan=\"4\">Season complete — no championship rounds remain.</td></tr>';}")
  .replace('Future tracks are treated as exchangeable with those observations. This cannot produce every possible upset or predict development, weather or future penalties.', "${T.gps_remaining?'Future tracks are treated as exchangeable with those observations. This cannot produce every possible upset or predict development, weather or future penalties.':'The championship season is complete, so no future weekend is sampled; the recorded trials reproduce the already settled outcome.'}")
  .replace(" const panel=document.getElementById('panel-'+key),upcoming=document.createElement('div');upcoming.className='next-up';upcoming.innerHTML=`<strong>Next: ${esc(S.calendar[0].gp)} · ${esc(S.calendar[0].circuit)}</strong><br>All session starts below use Australia/Brisbane · AEST (UTC+10).<div class=\"board next-sessions\"><table><thead><tr><th>Session</th><th>Brisbane date and time</th></tr></thead><tbody>${SESSIONS[key].map(s=>`<tr><td>${esc(s.session)}</td><td><time datetime=\"${esc(s.brisbane)}\">${esc(s.display)}</time></td></tr>`).join('')}</tbody></table></div><p class=\"source-line\"><a href=\"${SESSION_SOURCES[key]}\" target=\"_blank\" rel=\"noopener noreferrer\">Official timetable</a> · checked 30 November 2026 · session times may change</p>`;panel.prepend(upcoming);", " const panel=document.getElementById('panel-'+key),upcoming=document.createElement('div'),hasNext=S.calendar.length>0;upcoming.className='next-up';upcoming.innerHTML=hasNext?`<strong>Next: ${esc(S.calendar[0].gp)} · ${esc(S.calendar[0].circuit)}</strong><br>All session starts below use Australia/Brisbane · AEST (UTC+10).<div class=\"board next-sessions\"><table><thead><tr><th>Session</th><th>Brisbane date and time</th></tr></thead><tbody>${SESSIONS[key].map(s=>`<tr><td>${esc(s.session)}</td><td><time datetime=\"${esc(s.brisbane)}\">${esc(s.display)}</time></td></tr>`).join('')}</tbody></table></div><p class=\"source-line\"><a href=\"${SESSION_SOURCES[key]}\" target=\"_blank\" rel=\"noopener noreferrer\">Official timetable</a> · checked 30 November 2026 · session times may change</p>`:`<strong>2026 season complete</strong><br>No championship Grand Prix or Sprint remains.<p class=\"source-line\"><a href=\"${SESSION_SOURCES[key]}\" target=\"_blank\" rel=\"noopener noreferrer\">Official calendar</a> · checked 30 November 2026</p>`;panel.prepend(upcoming);");

assert(page.includes("hasNext=S.calendar.length>0"), 'Season-complete next-event handling was not updated');
assert(page.includes("Season complete — no championship rounds remain."), 'Empty calendar handling was not updated');
fs.writeFileSync(pagePath, page);
console.log(`Updated ${pagePath}`);

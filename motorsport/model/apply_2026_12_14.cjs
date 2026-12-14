const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const output = JSON.parse(fs.readFileSync(path.join(__dirname, 'outputs-2026-12-14.json'), 'utf8'));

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

const fiaReview = 'https://www.fia.com/system/files/documents/doc_67_-_2026_abu_dhai_grand_prix_-_decision_-_mclaren_right_of_review_document_62.pdf';
const f1News = [
  {tag:'confirmed',title:'Abu Dhabi Right of Review petition rejected',body:'The FIA stewards rejected McLaren’s petition on 12 December after finding the submitted 360-degree footage was available before the original hearing and was not significant. The decision is not appealable, so the final classification and championship tables remain unchanged.',src:fiaReview,srcNote:'FIA Stewards’ Document 67 · published 12 December; checked 14 December 2026'},
  {tag:'confirmed',title:'Official 2027 Grand Prix start times published',body:'Formula 1 has published local Sprint, qualifying and race start times for all 24 rounds of the 2027 season. The schedule begins in Bahrain in March and closes in Abu Dhabi in December; Brisbane conversions will be added with next season’s dashboard.',src:'https://www.formula1.com/en/latest/article/official-grand-prix-start-times-for-2027-f1-season-confirmed.1rQfmyNMmlfKoSXqRXuP6G',srcNote:'Official Formula 1 announcement · published 9 December; checked 14 December 2026'},
  {tag:'confirmed',title:'The 2027 Formula 1 grid is complete',body:'Formula 1’s official team-by-team guide records the confirmed driver pairings for all eleven teams. It is a next-season reference and does not alter the completed 2026 results or model.',src:'https://www.formula1.com/en/latest/article/2027-f1-line-ups-confirmed-in-full-who-is-on-the-grid-for-next-season.4CSw0BzYUotJ459iJ8jEGX.4CSw0BzYUotJ459iJ8jEGX',srcNote:'Official Formula 1 guide · published 26 November; rechecked 14 December 2026'}
];
const motoNews = [
  {tag:'confirmed',title:'MotoGP confirms 2027 start times and weekend format',body:'MotoGP has published its revised 2027 schedule: Sprint qualifying moves to Friday, the Sprint is set for Saturday afternoon, Sunday warm-up is removed and the Grand Prix starts later. Exact Brisbane conversions will accompany next season’s event listings.',src:'https://www.motogp.com/en/news/2026/11/12/motogp-confirms-official-grand-prix-start-times-for-2027/1269961',srcNote:'Official MotoGP announcement · published 11 December; checked 14 December 2026'},
  {tag:'confirmed',title:'The 2027 MotoGP rider grid is listed',body:'MotoGP’s official grid page now records the confirmed riders and teams for the new 850cc era. It is a next-season reference and does not change the completed 2026 championship tables.',src:'https://www.motogp.com/en/news/2026/12/01/2027-motogp-grid/1075037',srcNote:'Official MotoGP grid guide · updated December; checked 14 December 2026'},
  {tag:'confirmed',title:'New technical regulations debut at Valencia',body:'MotoGP reports that manufacturers began testing the 2027 850cc machinery, reduced aerodynamics and non-ride-height-device package at Valencia. The session was a technical test, not a points-scoring championship event.',src:'https://www.motogp.com/en/news/2026/12/04/el-nuevo-reglamento-tecnico-de-motogp-debuta-por-todo-lo-alto-en-valencia/1269958',srcNote:'Official MotoGP report · published 4 December; checked 14 December 2026'}
];

let page = fs.readFileSync(pagePath, 'utf8');
assert(page.includes('updated 7 December 2026 · v26'));

const f1Races = getConst(page, 'F1_RACES');
const f1Final = f1Races.find(r => r.event_id === 'f1:2026:abu-dhabi:r23');
assert(f1Final);
f1Final.checked_at = '14 December 2026';
if (!f1Final.sources.some(([label]) => label === 'FIA Right of Review decision')) {
  f1Final.sources.splice(-1, 0, ['FIA Right of Review decision', fiaReview]);
}
f1Final.note = 'This is the FIA final classification published on 6 December. Lawson received a five-second track-limits penalty and Norris a five-second penalty for leaving the track and gaining a lasting advantage. McLaren withdrew its initial notice of intention to appeal; its later Right of Review petition was rejected in FIA Stewards’ Document 67 on 12 December, and that decision is not appealable. The order and championship tables are therefore unchanged. The 2026 GP fastest lap is distinct from the historical circuit race-lap record.';

const motoRaces = getConst(page, 'MOTO_RACES');
const motoFinal = motoRaces.find(r => r.event_id === 'moto:2026:valencia:r22');
assert(motoFinal);
motoFinal.checked_at = '14 December 2026';

page = setConst(page, 'F1_RACES', f1Races);
page = setConst(page, 'MOTO_RACES', motoRaces);
page = setConst(page, 'F1_NEWS', f1News);
page = setConst(page, 'MOTO_NEWS', motoNews);
page = setConst(page, 'FORECAST', output);

page = replaceExact(page,
  '<div class="kicker">Points board · 2026 season · updated 7 December 2026 · v26 · official results reconciled · model recalculated</div>',
  '<div class="kicker">Points board · 2026 season · updated 14 December 2026 · v27 · official results reconciled · model recalculated</div>');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/piastri-silverstone-2024-20261207\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/russell-silverstone-2024-20261214.jpg" alt="George Russell driving a Mercedes in wet conditions at the 2024 British Grand Prix at Silverstone" width="960" height="543" decoding="async"><figcaption><strong>Archive photo · George Russell, British Grand Prix at Silverstone, 2024.</strong><br>Photo © Jen Ross / <a href="https://commons.wikimedia.org/wiki/File:2024_British_Grand_Prix,_Russell_(3).jpg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'F1 photo');
page = replaceOne(page, /<figure class="archive-photo"><img src="photos\/binder-bradl-valencia-2020-20261207\.jpg"[^\n]*<\/figure>/,
  '<figure class="archive-photo"><img src="photos/marquez-pack-brno-2019-20261214.jpg" alt="Marc Márquez leading the MotoGP field on the opening lap of the 2019 Czech Republic Grand Prix at Brno" width="960" height="640" decoding="async" loading="lazy"><figcaption><strong>Archive photo · Marc Márquez leads the field, Czech Republic Grand Prix at Brno, 2019.</strong><br>Photo © Box Repsol / <a href="https://commons.wikimedia.org/wiki/File:Marc_M%C3%A1rquez_leads_the_pack_2019_Brno.jpeg">Wikimedia Commons source</a> · <a href="https://creativecommons.org/licenses/by/2.0/" rel="license">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a> · Wikimedia 960px thumbnail, proportionally resized; no cropping, recolouring or other edits.</figcaption></figure>', 'MotoGP photo');

page = replaceExact(page,
  '<p class="source-line">Final standings checked 7 December 2026 against the FIA round-23 <a href="https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf">championship-points sheet</a>, <a href="https://www.formula1.com/en/results/2026/drivers">official driver table</a> and <a href="https://www.formula1.com/en/results/2026/team">official team table</a>. Driver and constructor totals both equal 2,539 points; official countback order is preserved. The published order remains subject to McLaren’s notice of intention to appeal Stewards’ Document 62.</p>',
  `<p class="source-line">Final standings rechecked 14 December 2026 against the FIA round-23 <a href="https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf">championship-points sheet</a>, <a href="${fiaReview}">Stewards’ Document 67</a>, <a href="https://www.formula1.com/en/results/2026/drivers">official driver table</a> and <a href="https://www.formula1.com/en/results/2026/team">official team table</a>. Driver and constructor totals both equal 2,539 points; official countback order is preserved. The Right of Review petition was rejected, the decision is not appealable, and the published tables are unchanged.</p>`);
page = replaceExact(page,
  '<p class="source-line">Final standings rechecked 7 December 2026 against MotoGP’s official <a href="https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship">riders’ championship table</a> and the complete Valencia Sprint and GP sheets. GP and Sprint points total 4,016; official countback order is preserved, and substitutes and wildcards needed to reconcile the season remain shown.</p>',
  '<p class="source-line">Final standings rechecked 14 December 2026 against MotoGP’s official <a href="https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship">riders’ championship table</a> and the complete Valencia Sprint and GP sheets. GP and Sprint points total 4,016; official countback order is preserved, and substitutes and wildcards needed to reconcile the season remain shown.</p>');
page = page
  .replaceAll('Final calendar status checked 7 December.', 'Final calendar status rechecked 14 December.')
  .replaceAll('Final calendar status rechecked 7 December.', 'Final calendar status rechecked 14 December.')
  .replaceAll('News checked: 7 December 2026. Stories stay hidden until the latest weekend is marked watched. Each concise original summary links directly to an official source; confirmed facts and any unresolved official process are labelled.', 'News checked: 14 December 2026. Stories stay hidden until the latest weekend is marked watched. Each concise original summary links directly to an official source; only confirmed items are included this week.')
  .replaceAll('Experimental model · calculated 7 December 2026.', 'Experimental model · calculated 14 December 2026.')
  .replaceAll('model/inputs-2026-12-07.json', 'model/inputs-2026-12-14.json')
  .replaceAll('model/outputs-2026-12-07.json', 'model/outputs-2026-12-14.json')
  .replace("${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 7 December 2026':'Previously verified source'}", "${r.checked_at?'Checked '+esc(r.checked_at):latest?'Checked 14 December 2026':'Previously verified source'}")
  .replaceAll('Official timetable</a> · checked 7 December 2026', 'Official timetable</a> · checked 14 December 2026')
  .replaceAll('Official calendar</a> · checked 7 December 2026', 'Official calendar</a> · checked 14 December 2026');

page = replaceExact(page,
  '<p><strong>Checked 7 December 2026 · v26.</strong> Added the completed Formula 1 season finale, the FIA-published classifications, penalties and final tables, refreshed both series’ official news and calendar status, replaced both archive photographs and recalculated the two championship analyses. The new Formula 1 event starts protected independently; MotoGP keeps its existing Valencia protection.</p>',
  '<p><strong>Checked 14 December 2026 · v27.</strong> Finalised the post-season FIA review status without changing the published tables, rechecked both completed championships and calendars, refreshed official next-season news, replaced both archive photographs and reran the two recorded championship calculations. Existing event-specific spoiler protection remains in place.</p>');
page = replaceExact(page,
  '<p>Historical photos have visible creator, source, exact licence/version links and resizing disclosures. This edition uses two individually verified Wikimedia Commons images: one CC BY 4.0 and one CC BY 2.0. <a href="photos/CREDITS.md">Photo credits and reuse details</a>. No endorsement is implied.</p>',
  '<p>Historical photos have visible creator, source, exact licence/version links and resizing disclosures. This edition uses two individually verified Wikimedia Commons images, both CC BY 2.0. <a href="photos/CREDITS.md">Photo credits and reuse details</a>. No endorsement is implied.</p>');
page = replaceExact(page,
  '<p><a href="index-v25-2026-12-07-before-maintenance.html">Previous edition · v25 · 30 November 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>',
  '<p><a href="index-v26-2026-12-14-before-maintenance.html">Previous edition · v26 · 7 December 2026</a> — exact pre-maintenance archive; may contain spoilers and superseded information. Every earlier archive and referenced image remains preserved.</p>');
page = replaceExact(page,
  '<p>Probabilities were recalculated on 7 December 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; both seasons have zero remaining points because their 2026 calendars are complete.</p>',
  '<p>Probabilities were recalculated on 14 December 2026 using 200,000 simulations per championship with recorded seeds. Mathematical eligibility and maximum possible points remain separate from simulated chances; both seasons have zero remaining points because their 2026 calendars are complete.</p>');

assert(page.includes('updated 14 December 2026 · v27'));
assert(page.includes('index-v26-2026-12-14-before-maintenance.html'));
assert(page.includes('FIA Right of Review decision'));
assert(!page.includes('subject to McLaren’s notice of intention to appeal'));
assert(!page.includes('order remains subject'));
fs.writeFileSync(pagePath, page);
console.log(`Updated ${pagePath}`);

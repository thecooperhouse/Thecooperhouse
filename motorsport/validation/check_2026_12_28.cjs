const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const expected = require('./check_2026_12_07.cjs');

const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const pageRows = entries => entries.map(e => [e.position,e.name,e.team,e.points,e.status,e.laps,e.classified]);
const inputRows = entries => entries.map(e => [e.position,e.name,e.team,e.points,e.status || (e.position === 1 ? e.time : `+${e.gap}`),e.laps,e.classified]);

function check(root) {
  const base = path.join(root, 'motorsport');
  const page = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
  const data = name => {
    const match = page.match(new RegExp(`const ${name} = (.*);`));
    assert(match, `Missing page data constant ${name}`);
    return JSON.parse(match[1]);
  };

  const f1 = data('F1_RACES').find(r => r.event_id === 'f1:2026:abu-dhabi:r23');
  const moto = data('MOTO_RACES').find(r => r.event_id === 'moto:2026:valencia:r22');
  assert(f1 && moto, 'Protected latest event IDs must be present');
  assert.equal(f1.checked_at, '28 December 2026');
  assert.equal(moto.checked_at, '28 December 2026');
  assert.deepEqual(pageRows(f1.race.classification), expected.f1RaceExpected);
  assert.deepEqual(pageRows(moto.sprint.classification), expected.motoSprintExpected);
  assert.deepEqual(pageRows(moto.race.classification), expected.motoRaceExpected);
  assert.equal(f1.race.classification.reduce((n,e)=>n+e.points,0), 101);
  assert(f1.note.includes('Right of Review petition was rejected'));
  assert(f1.note.includes('decision is not appealable'));

  const inputRel = page.match(/href="(model\/inputs-[^"]+\.json)"/)[1];
  const outputRel = page.match(/href="(model\/outputs-[^"]+\.json)"/)[1];
  assert.equal(inputRel, 'model/inputs-2026-12-28.json');
  assert.equal(outputRel, 'model/outputs-2026-12-28.json');
  const inputBytes = fs.readFileSync(path.join(base, inputRel));
  const input = JSON.parse(inputBytes);
  const output = JSON.parse(fs.readFileSync(path.join(base, outputRel)));
  const f1Input = input.f1.rounds.find(r => r.round === 23);
  const motoInput = input.moto.rounds.find(r => r.round === 22);
  assert.deepEqual(inputRows(f1Input.race.entries), expected.f1RaceExpected);
  assert.deepEqual(inputRows(motoInput.sprint.entries), expected.motoSprintExpected);
  assert.deepEqual(inputRows(motoInput.race.entries), expected.motoRaceExpected);
  assert.equal(f1Input.race.source_checked_at, '2026-12-28');
  assert.equal(motoInput.sprint.source_checked_at, '2026-12-28');
  assert.equal(motoInput.race.source_checked_at, '2026-12-28');
  assert.equal(f1Input.race.source_sha256, 'a696ef434830953fe21c96e69f3a5ddd73932d09df319d5c84af7910b477e249');
  assert.equal(input.standings_source_sha256.f1, '3a4b3d1fd6922788a14f9d77be6c230b63a222dfe0190de11ce2ba16da94a2f4');
  assert.equal(input.standings_source_sha256.moto, '10e262b866a5ad99f105d42da712b3901f55a75971a85445e558f32eb8c356dc');
  assert.equal(input.post_season_decisions[0].source_sha256, '092c532daafea6dcfaf48b854d4a347ee215f3c453f90fb8c7f96b450363d3c7');
  assert.equal(output.model_version, 'weekend-bootstrap-1.0.12');
  assert.equal(output.input_sha256, sha256(inputBytes));
  assert.equal(output.code_sha256, sha256(fs.readFileSync(path.join(base, 'model/championship_model.py'))));
  assert.deepEqual([output.f1.simulations,output.moto.simulations], [200000,200000]);
  assert.deepEqual([output.f1.seed,output.moto.seed], [20261228,20261229]);
  assert.deepEqual([output.f1.gps_remaining,output.f1.sprints_remaining,output.f1.maximum_remaining_points], [0,0,0]);
  assert.deepEqual([output.moto.gps_remaining,output.moto.sprints_remaining,output.moto.maximum_remaining_points], [0,0,0]);
  assert.equal(output.f1.rows.find(r=>r.mathematical.status==='Clinched').simulated_titles, 200000);
  assert.equal(output.moto.rows.find(r=>r.mathematical.status==='Clinched').simulated_titles, 200000);
  assert.equal(output.f1.constructors.rows.find(r=>r.mathematical.status==='Clinched').simulated_titles, 200000);
  assert.deepEqual([output.f1.unresolved_tie_trials,output.moto.unresolved_tie_trials,output.f1.constructors.unresolved_tie_trials],[0,0,0]);
  assert(Object.values(output.checks).every(Boolean), 'All model invariants must pass');
  assert.deepEqual(data('FORECAST'), output, 'Embedded forecast must match saved output');

  const f1Standings = data('F1_STANDINGS');
  const constructors = data('F1_CONSTRUCTORS');
  const motoStandings = data('MOTO_STANDINGS');
  assert.equal(f1Standings.reduce((n,r)=>n+r[2],0), 2539);
  assert.equal(constructors.reduce((n,r)=>n+r[1],0), 2539);
  assert.equal(motoStandings.reduce((n,r)=>n+r[2],0), 4016);
  assert.deepEqual(f1Standings, input.f1.standings);
  assert.deepEqual(constructors, input.f1.constructors);
  assert.deepEqual(motoStandings, input.moto.standings);
  const ref = JSON.parse(fs.readFileSync(path.join(base, 'validation/standings-reference.json')));
  assert.equal(ref.verified_date_brisbane, '2026-12-28');
  assert.deepEqual(ref.tables.f1.rows, f1Standings.map(r=>[r[0],r[2]]));
  assert.deepEqual(ref.tables.constructors.rows, constructors);
  assert.deepEqual(ref.tables.moto.rows, motoStandings.map(r=>[r[0],r[2]]));
  assert.deepEqual(data('F1_CALENDAR'), []);
  assert.deepEqual(data('MOTO_CALENDAR'), []);
  assert.deepEqual(data('SESSIONS'), {f1:[],moto:[]});

  assert.equal(sha256(fs.readFileSync(path.join(base, 'index-v28-2026-12-28-before-maintenance.html'))), 'd633b235a71da54692f553f37ab4b003c330809becc61ce7c3846535ca098c85');
  assert.equal(sha256(fs.readFileSync(path.join(base, 'photos/webber-singapore-2010-20261228.jpg'))), 'd4c83f9b8e692e8b76a5ba061fa6d830f9b37efac1e63a9f89284c5c2213d0fe');
  assert.equal(sha256(fs.readFileSync(path.join(base, 'photos/marquez-teruel-2020-20261228.jpg'))), '2631e461bc35b60c9891e2ff1ea091d70c9675e4cd6012fd18fb1741dcfa72d8');
  const archive = fs.readFileSync(path.join(base, 'index-v28-2026-12-28-before-maintenance.html'), 'utf8');
  for (const [,src] of archive.matchAll(/<img[^>]+src="(photos\/[^"]+)"/g)) assert(fs.existsSync(path.join(base,src)), `Missing archived asset ${src}`);
  const credits = fs.readFileSync(path.join(base, 'photos/CREDITS.md'), 'utf8');
  assert(credits.includes('Added in v29 — 28 December 2026'));
  assert(credits.includes('LG전자 / LGEPR'));
  assert(credits.includes('Box Repsol'));
  assert(credits.includes('Creative Commons Attribution 2.0 Generic (CC BY 2.0)'));
  assert(page.includes('updated 28 December 2026 · v29'));
  assert(page.includes('index-v28-2026-12-28-before-maintenance.html'));
  assert(page.includes('Alpine sets Milan launch and welcomes Gucci as title partner'));
  assert(page.includes('Trackhouse confirms Manuel Gonzalez for 2027'));
  assert(page.includes('News checked: 28 December 2026.'));
  assert.equal(input.current_news_sources.length, 2);
  assert.equal(input.photo_sources.length, 2);
  assert(input.check_scope.includes('FIA web classifications page'));
  assert(page.includes("hasNext=S.calendar.length>0"));
  assert(page.includes('Season complete — no championship rounds remain.'));
  for (const match of page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(match[1]);
  return {f1RaceExpected:expected.f1RaceExpected,motoSprintExpected:expected.motoSprintExpected,motoRaceExpected:expected.motoRaceExpected};
}

module.exports = {check,f1RaceExpected:expected.f1RaceExpected,motoSprintExpected:expected.motoSprintExpected,motoRaceExpected:expected.motoRaceExpected};
if (require.main === module) {
  check(path.resolve(__dirname, '../..'));
  console.log('28 December standings, model, news, photos, spoiler IDs and archive checks passed');
}

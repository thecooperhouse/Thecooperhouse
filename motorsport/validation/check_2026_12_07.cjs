const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const prior = require('./check_2026_11_30.cjs');

const f1RaceExpected = [
  [1,'Max Verstappen','Red Bull Racing',25,'1:27:36.635',58,true],
  [2,'Oscar Piastri','McLaren',18,'+1.672s',58,true],
  [3,'Kimi Antonelli','Mercedes',15,'+2.315s',58,true],
  [4,'George Russell','Mercedes',12,'+9.533s',58,true],
  [5,'Lando Norris','McLaren',10,'+13.790s',58,true],
  [6,'Lewis Hamilton','Ferrari',8,'+15.802s',58,true],
  [7,'Charles Leclerc','Ferrari',6,'+17.050s',58,true],
  [8,'Isack Hadjar','Red Bull Racing',4,'+23.772s',58,true],
  [9,'Pierre Gasly','Alpine',2,'+74.443s',58,true],
  [10,'Oliver Bearman','Haas F1 Team',1,'+83.174s',58,true],
  [11,'Franco Colapinto','Alpine',0,'+85.366s',58,true],
  [12,'Nico Hülkenberg','Audi',0,'+86.310s',58,true],
  [13,'Liam Lawson','Racing Bulls',0,'+86.852s',58,true],
  [14,'Carlos Sainz','Williams',0,'+1 lap',57,true],
  [15,'Rafael Câmara','Haas F1 Team',0,'+1 lap',57,true],
  [16,'Fernando Alonso','Aston Martin',0,'+1 lap',57,true],
  [17,'Alexander Albon','Williams',0,'+1 lap',57,true],
  [18,'Lance Stroll','Aston Martin',0,'+1 lap',57,true],
  [19,'Sergio Pérez','Cadillac',0,'+2 laps',56,true],
  [null,'Gabriel Bortoleto','Audi',0,'DNF',36,false],
  [null,'Valtteri Bottas','Cadillac',0,'DNF',23,false],
  [null,'Arvid Lindblad','Racing Bulls',0,'DNF',0,false]
];
const f1QualifyingExpected = [
  'Isack Hadjar','Kimi Antonelli','George Russell','Max Verstappen','Oscar Piastri','Lewis Hamilton',
  'Lando Norris','Charles Leclerc','Arvid Lindblad','Liam Lawson','Pierre Gasly','Nico Hülkenberg',
  'Franco Colapinto','Oliver Bearman','Carlos Sainz','Gabriel Bortoleto','Alexander Albon','Rafael Câmara',
  'Fernando Alonso','Lance Stroll','Valtteri Bottas','Sergio Pérez'
];
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const pageRows = entries => entries.map(e => [e.position,e.name,e.team,e.points,e.status,e.laps,e.classified]);
const inputRows = entries => entries.map(e => [e.position,e.name,e.team,e.points,e.status || (e.position === 1 ? e.time : `+${e.gap}`),e.laps,e.classified]);

function check(root) {
  const base = path.join(root,'motorsport');
  const pageBytes = fs.readFileSync(path.join(base,'index.html'));
  const page = pageBytes.toString('utf8');
  const data = name => {
    const match = page.match(new RegExp(`const ${name} = (.*);`));
    assert(match, `Missing page data constant ${name}`);
    return JSON.parse(match[1]);
  };

  const f1 = data('F1_RACES').find(r => r.event_id === 'f1:2026:abu-dhabi:r23');
  const moto = data('MOTO_RACES').find(r => r.event_id === 'moto:2026:valencia:r22');
  assert(f1 && moto, 'Protected latest event IDs must be present');
  assert.deepEqual(pageRows(f1.race.classification), f1RaceExpected);
  assert.deepEqual(pageRows(moto.sprint.classification), prior.motoSprintExpected);
  assert.deepEqual(pageRows(moto.race.classification), prior.motoRaceExpected);
  assert.deepEqual(f1.race.podium, f1.race.classification.slice(0,3).map(e => [e.name,e.team,e.status]));
  assert.deepEqual([f1.race.fl.who,f1.race.fl.t,f1.records[0].who,f1.records[0].t], ['Max Verstappen','1:27.335','Kevin Magnussen','1:25.637']);
  assert.equal(f1.race.classification.reduce((n,e)=>n+e.points,0),101);
  assert(f1.note.includes('subject to McLaren’s notice of intention to appeal'));

  const inputRel = page.match(/href="(model\/inputs-[^"]+\.json)"/)[1];
  const outputRel = page.match(/href="(model\/outputs-[^"]+\.json)"/)[1];
  assert.equal(inputRel,'model/inputs-2026-12-07.json');
  assert.equal(outputRel,'model/outputs-2026-12-07.json');
  const inputBytes = fs.readFileSync(path.join(base,inputRel));
  const input = JSON.parse(inputBytes);
  const output = JSON.parse(fs.readFileSync(path.join(base,outputRel)));
  const round = input.f1.rounds.find(r=>r.round===23);
  assert.deepEqual(inputRows(round.race.entries),f1RaceExpected);
  assert.deepEqual(round.qualifying.entries.map(e=>e.name),f1QualifyingExpected);
  assert.equal(round.race.source_sha256,'a696ef434830953fe21c96e69f3a5ddd73932d09df319d5c84af7910b477e249');
  assert.equal(round.qualifying.source_sha256,'511df179cf4c4621fea83f6aa0362491eadc14642495673d14f883358e3b77d6');
  assert.equal(input.standings_source_sha256.f1,'3a4b3d1fd6922788a14f9d77be6c230b63a222dfe0190de11ce2ba16da94a2f4');
  assert.equal(output.model_version,'weekend-bootstrap-1.0.9');
  assert.equal(output.input_sha256,sha256(inputBytes));
  assert.equal(output.code_sha256,sha256(fs.readFileSync(path.join(base,'model/championship_model.py'))));
  assert.deepEqual([output.f1.simulations,output.moto.simulations],[200000,200000]);
  assert.deepEqual([output.f1.seed,output.moto.seed],[20261207,20261208]);
  assert.deepEqual([output.f1.gps_remaining,output.f1.sprints_remaining,output.f1.maximum_remaining_points],[0,0,0]);
  assert.deepEqual([output.moto.gps_remaining,output.moto.sprints_remaining,output.moto.maximum_remaining_points],[0,0,0]);
  assert.equal(output.f1.rows.find(r=>r.mathematical.status==='Clinched').simulated_titles,200000);
  assert.equal(output.moto.rows.find(r=>r.mathematical.status==='Clinched').simulated_titles,200000);
  assert.equal(output.f1.constructors.rows.find(r=>r.mathematical.status==='Clinched').simulated_titles,200000);
  assert(Object.values(output.checks).every(Boolean),'All model invariants must pass');
  assert.deepEqual(data('FORECAST'),output,'Embedded forecast must exactly match saved output');

  const f1Standings = data('F1_STANDINGS');
  const constructors = data('F1_CONSTRUCTORS');
  const motoStandings = data('MOTO_STANDINGS');
  assert.equal(f1Standings.reduce((n,r)=>n+r[2],0),2539);
  assert.equal(constructors.reduce((n,r)=>n+r[1],0),2539);
  assert.equal(motoStandings.reduce((n,r)=>n+r[2],0),4016);
  assert.deepEqual(f1Standings,input.f1.standings);
  assert.deepEqual(constructors,input.f1.constructors);
  assert.deepEqual(motoStandings,input.moto.standings);
  const ref = JSON.parse(fs.readFileSync(path.join(base,'validation/standings-reference.json')));
  assert.deepEqual(ref.tables.f1.rows,f1Standings.map(r=>[r[0],r[2]]));
  assert.deepEqual(ref.tables.constructors.rows,constructors);
  assert.deepEqual(ref.tables.moto.rows,motoStandings.map(r=>[r[0],r[2]]));
  assert.deepEqual(data('F1_CALENDAR'),[]);
  assert.deepEqual(data('MOTO_CALENDAR'),[]);
  assert.deepEqual(data('SESSIONS'),{f1:[],moto:[]});

  const archive = fs.readFileSync(path.join(base,'index-v25-2026-12-07-before-maintenance.html'));
  assert.equal(sha256(archive),'9daea207e53f01f0075806f2fe987318cc9b7cde1adb32e074efe93a857c2434');
  assert.equal(sha256(fs.readFileSync(path.join(base,'photos/piastri-silverstone-2024-20261207.jpg'))),'97d56d1a5dce2980d6d4ec14312676add7fff9483033890320b7bf7a75c54220');
  assert.equal(sha256(fs.readFileSync(path.join(base,'photos/binder-bradl-valencia-2020-20261207.jpg'))),'6f51999f8363af817e6fd6f02c9e0706401231258ab9c1cf01622efe4379dcfb');
  assert.equal((page.match(/Creative Commons Attribution 2\.0 Generic \(CC BY 2\.0\)/g)||[]).length>=2,true);
  assert(page.includes('index-v25-2026-12-07-before-maintenance.html'));
  assert(page.includes('updated 7 December 2026 · v26'));
  assert(page.includes('subject to McLaren’s notice of intention to appeal'));
  assert(page.includes("hasNext=S.calendar.length>0"));
  assert(page.includes('Season complete — no championship rounds remain.'));
  for(const match of page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(match[1]);
  return {f1RaceExpected,motoSprintExpected:prior.motoSprintExpected,motoRaceExpected:prior.motoRaceExpected};
}

module.exports = {check,f1RaceExpected,motoSprintExpected:prior.motoSprintExpected,motoRaceExpected:prior.motoRaceExpected};
if(require.main===module){
  check(path.resolve(__dirname,'../..'));
  console.log('7 December final-season classifications, points, model, photos, spoiler IDs and archive checks passed');
}

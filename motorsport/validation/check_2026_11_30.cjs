const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const f1RaceExpected = [
  [1,'Kimi Antonelli','Mercedes',25,'1:23:58.209',57,true],
  [2,'George Russell','Mercedes',18,'+31.476s',57,true],
  [3,'Oscar Piastri','McLaren',15,'+33.017s',57,true],
  [4,'Max Verstappen','Red Bull Racing',12,'+34.254s',57,true],
  [5,'Lando Norris','McLaren',10,'+39.131s',57,true],
  [6,'Lewis Hamilton','Ferrari',8,'+57.518s',57,true],
  [7,'Charles Leclerc','Ferrari',6,'+58.001s',57,true],
  [8,'Isack Hadjar','Red Bull Racing',4,'+59.323s',57,true],
  [9,'Liam Lawson','Racing Bulls',2,'+1 lap',56,true],
  [10,'Gabriel Bortoleto','Audi',1,'+1 lap',56,true],
  [11,'Oliver Bearman','Haas F1 Team',0,'+1 lap',56,true],
  [12,'Nico Hülkenberg','Audi',0,'+1 lap',56,true],
  [13,'Franco Colapinto','Alpine',0,'+1 lap',56,true],
  [14,'Pierre Gasly','Alpine',0,'+1 lap',56,true],
  [15,'Carlos Sainz','Williams',0,'+1 lap',56,true],
  [16,'Rafael Câmara','Haas F1 Team',0,'+1 lap',56,true],
  [17,'Alexander Albon','Williams',0,'+2 laps',55,true],
  [18,'Sergio Pérez','Cadillac',0,'+2 laps',55,true],
  [19,'Valtteri Bottas','Cadillac',0,'+3 laps',54,true],
  [null,'Fernando Alonso','Aston Martin',0,'DNF',34,false],
  [null,'Lance Stroll','Aston Martin',0,'DNF',25,false],
  [null,'Arvid Lindblad','Racing Bulls',0,'DNF',12,false]
];
const motoSprintExpected = [
  [1,'Marco Bezzecchi','Aprilia Racing',12,"18'01.139",12,true],
  [2,'Jorge Martín','Aprilia Racing',9,'+2.924',12,true],
  [3,'Enea Bastianini','KTM Tech3',7,'+3.759',12,true],
  [4,'Ai Ogura','Trackhouse Aprilia',6,'+3.946',12,true],
  [5,'Fabio Di Giannantonio','VR46 Ducati',5,'+5.062',12,true],
  [6,'Álex Márquez','Gresini Ducati',4,'+5.375',12,true],
  [7,'Pedro Acosta','Red Bull KTM',3,'+8.030',12,true],
  [8,'Brad Binder','Red Bull KTM',2,'+9.404',12,true],
  [9,'Pol Espargaró','KTM Tech3',1,'+10.664',12,true],
  [10,'Joan Mir','Honda HRC',0,'+11.365',12,true],
  [11,'Fabio Quartararo','Monster Yamaha',0,'+11.959',12,true],
  [12,'Diogo Moreira','LCR Honda',0,'+12.534',12,true],
  [13,'Marc Márquez','Ducati Lenovo',0,'+12.697',12,true],
  [14,'Luca Marini','Honda HRC',0,'+13.081',12,true],
  [15,'Johann Zarco','LCR Honda',0,'+13.210',12,true],
  [16,'Jack Miller','Pramac Yamaha',0,'+15.026',12,true],
  [17,'Álex Rins','Monster Yamaha',0,'+15.158',12,true],
  [18,'Iker Lecuona','Ducati Lenovo',0,'+15.401',12,true],
  [19,'Franco Morbidelli','VR46 Ducati',0,'+18.456',12,true],
  [20,'Augusto Fernández','Pramac Yamaha',0,'+22.645',12,true],
  [21,'Raúl Fernández','Trackhouse Aprilia',0,'+22.753',12,true],
  [null,'Fermín Aldeguer','Gresini Ducati',0,'DNF',9,false]
];
const motoRaceExpected = [
  [1,'Raúl Fernández','Trackhouse Aprilia',25,"40'46.900",27,true],
  [2,'Marc Márquez','Ducati Lenovo',20,'+2.200',27,true],
  [3,'Pedro Acosta','Red Bull KTM',16,'+2.418',27,true],
  [4,'Marco Bezzecchi','Aprilia Racing',13,'+3.660',27,true],
  [5,'Jorge Martín','Aprilia Racing',11,'+7.555',27,true],
  [6,'Ai Ogura','Trackhouse Aprilia',10,'+10.309',27,true],
  [7,'Fermín Aldeguer','Gresini Ducati',9,'+11.687',27,true],
  [8,'Enea Bastianini','KTM Tech3',8,'+16.274',27,true],
  [9,'Fabio Di Giannantonio','VR46 Ducati',7,'+18.593',27,true],
  [10,'Joan Mir','Honda HRC',6,'+20.308',27,true],
  [11,'Pol Espargaró','KTM Tech3',5,'+23.544',27,true],
  [12,'Diogo Moreira','LCR Honda',4,'+24.271',27,true],
  [13,'Johann Zarco','LCR Honda',3,'+24.687',27,true],
  [14,'Fabio Quartararo','Monster Yamaha',2,'+24.776',27,true],
  [15,'Luca Marini','Honda HRC',1,'+28.310',27,true],
  [16,'Franco Morbidelli','VR46 Ducati',0,'+33.048',27,true],
  [17,'Brad Binder','Red Bull KTM',0,'+36.166',27,true],
  [18,'Álex Rins','Monster Yamaha',0,'+42.980',27,true],
  [19,'Augusto Fernández','Pramac Yamaha',0,'+43.320',27,true],
  [20,'Jack Miller','Pramac Yamaha',0,'+58.364',27,true],
  [null,'Iker Lecuona','Ducati Lenovo',0,'DNF',5,false]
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

  const f1 = data('F1_RACES').find(r => r.event_id === 'f1:2026:qatar:r22');
  const moto = data('MOTO_RACES').find(r => r.event_id === 'moto:2026:valencia:r22');
  assert(f1 && moto, 'Newest event IDs must be present');
  assert.deepEqual(pageRows(f1.race.classification), f1RaceExpected);
  assert.deepEqual(pageRows(moto.sprint.classification), motoSprintExpected);
  assert.deepEqual(pageRows(moto.race.classification), motoRaceExpected);
  assert.deepEqual(f1.race.podium, f1.race.classification.slice(0,3).map(e => [e.name,e.team,e.status]));
  assert.deepEqual(moto.sprint.podium, moto.sprint.classification.slice(0,3).map(e => [e.name,e.team,e.status]));
  assert.deepEqual(moto.race.podium, moto.race.classification.slice(0,3).map(e => [e.name,e.team,e.status]));
  assert.deepEqual([f1.race.fl.who,f1.race.fl.t,f1.records[0].t], ['Kimi Antonelli','1:25.407','1:22.384']);
  assert.deepEqual([moto.sprint.fl.t,moto.race.fl.t,moto.records[0].t,moto.records[1].t], ['1:28.888','1:29.458','1:29.458','1:27.844']);
  assert.equal(f1.race.classification.reduce((n,e)=>n+e.points,0),101);
  assert.equal(moto.sprint.classification.reduce((n,e)=>n+e.points,0),49);
  assert.equal(moto.race.classification.reduce((n,e)=>n+e.points,0),140);

  const inputRel = page.match(/href="(model\/inputs-[^"]+\.json)"/)[1];
  const outputRel = page.match(/href="(model\/outputs-[^"]+\.json)"/)[1];
  assert.equal(inputRel,'model/inputs-2026-11-30.json');
  assert.equal(outputRel,'model/outputs-2026-11-30.json');
  const inputBytes = fs.readFileSync(path.join(base,inputRel));
  const input = JSON.parse(inputBytes);
  const output = JSON.parse(fs.readFileSync(path.join(base,outputRel)));
  assert.deepEqual(inputRows(input.f1.rounds.find(r=>r.round===22).race.entries),f1RaceExpected);
  assert.deepEqual(inputRows(input.moto.rounds.find(r=>r.round===22).sprint.entries),motoSprintExpected);
  assert.deepEqual(inputRows(input.moto.rounds.find(r=>r.round===22).race.entries),motoRaceExpected);
  assert.equal(output.model_version,'weekend-bootstrap-1.0.8');
  assert.equal(output.input_sha256,sha256(inputBytes));
  assert.equal(output.code_sha256,sha256(fs.readFileSync(path.join(base,'model/championship_model.py'))));
  assert.deepEqual([output.f1.simulations,output.moto.simulations],[200000,200000]);
  assert.deepEqual([output.f1.seed,output.moto.seed],[20261130,20261201]);
  assert.deepEqual([output.f1.gps_remaining,output.f1.sprints_remaining,output.f1.maximum_remaining_points],[1,0,25]);
  assert.deepEqual([output.moto.gps_remaining,output.moto.sprints_remaining,output.moto.maximum_remaining_points],[0,0,0]);
  assert(Object.values(output.checks).every(Boolean),'All model invariants must pass');
  assert.deepEqual(data('FORECAST'),output,'Embedded forecast must exactly match saved output');

  const f1Standings = data('F1_STANDINGS');
  const constructors = data('F1_CONSTRUCTORS');
  const motoStandings = data('MOTO_STANDINGS');
  assert.equal(f1Standings.reduce((n,r)=>n+r[2],0),2438);
  assert.equal(constructors.reduce((n,r)=>n+r[1],0),2438);
  assert.equal(motoStandings.reduce((n,r)=>n+r[2],0),4016);
  assert.deepEqual(f1Standings,input.f1.standings);
  assert.deepEqual(constructors,input.f1.constructors);
  assert.deepEqual(motoStandings,input.moto.standings);
  assert.deepEqual(motoStandings.slice(0,3).map(r=>[r[0],r[2]]),[['Marc Márquez',459],['Marco Bezzecchi',419],['Jorge Martín',416]]);

  const ref = JSON.parse(fs.readFileSync(path.join(base,'validation/standings-reference.json')));
  assert.deepEqual(ref.tables.f1.rows,f1Standings.map(r=>[r[0],r[2]]));
  assert.deepEqual(ref.tables.constructors.rows,constructors);
  assert.deepEqual(ref.tables.moto.rows,motoStandings.map(r=>[r[0],r[2]]));
  assert.deepEqual(data('F1_CALENDAR').map(e=>e.rd),[23]);
  assert.deepEqual(data('MOTO_CALENDAR'),[]);
  assert.deepEqual(data('SESSIONS'),input.viewing_times.sessions);
  assert.equal(data('SESSIONS').f1.at(-1).display,'Sun 6 Dec · 11:00 PM');
  assert.deepEqual(data('SESSIONS').moto,[]);

  const archive = fs.readFileSync(path.join(base,'index-v24-2026-11-30-before-maintenance.html'));
  assert.equal(sha256(archive),'bad498fee01a83572c67cdf85ce079975ad438f3d72bec8a23e5926781141a45');
  assert.equal(sha256(fs.readFileSync(path.join(base,'photos/bottas-singapore-2024-20261130.jpg'))),'1ae96c0d9afb4bbaee22ab2acf0b78a64278b82249eb990712fed1bd4bf21216');
  assert.equal(sha256(fs.readFileSync(path.join(base,'photos/marquez-motegi-2018-20261130.jpg'))),'e0de35c5073bac4692c62567c517de9c8685b3c5a6d3a664fb0070f345a5b2ca');
  assert(page.includes('Creative Commons Attribution 4.0 International (CC BY 4.0)'));
  assert(page.includes('Creative Commons Attribution 2.0 Generic (CC BY 2.0)'));
  assert(page.includes('index-v24-2026-11-30-before-maintenance.html'));
  assert(page.includes('updated 30 November 2026 · v25'));
  assert(page.includes("hasNext=S.calendar.length>0"));
  assert(page.includes('Season complete — no championship rounds remain.'));
  for(const match of page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(match[1]);
  return {f1RaceExpected,motoSprintExpected,motoRaceExpected};
}

module.exports = {check,f1RaceExpected,motoSprintExpected,motoRaceExpected};
if(require.main===module){
  check(path.resolve(__dirname,'../..'));
  console.log('30 November classifications, points, model, times, photos, empty calendar and archive checks passed');
}

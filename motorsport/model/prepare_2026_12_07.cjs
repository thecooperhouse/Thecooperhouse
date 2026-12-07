const fs = require('fs');
const path = require('path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const priorPath = path.join(__dirname, 'inputs-2026-11-30.json');
const outputPath = path.join(__dirname, 'inputs-2026-12-07.json');
const archivePath = path.join(root, 'index-v25-2026-12-07-before-maintenance.html');
const pagePath = path.join(root, 'index.html');
const input = JSON.parse(fs.readFileSync(priorPath, 'utf8'));
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

const raceSource = 'https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_final_race_classification.pdf';
const qualifyingSource = 'https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_final_qualifying_classification.pdf';
const pointsSource = 'https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf';
const raceRows = [
  ['Max Verstappen','Red Bull Racing',1,true,'1:27:36.635',25,58],
  ['Oscar Piastri','McLaren',2,true,'+1.672s',18,58],
  ['Kimi Antonelli','Mercedes',3,true,'+2.315s',15,58],
  ['George Russell','Mercedes',4,true,'+9.533s',12,58],
  ['Lando Norris','McLaren',5,true,'+13.790s',10,58],
  ['Lewis Hamilton','Ferrari',6,true,'+15.802s',8,58],
  ['Charles Leclerc','Ferrari',7,true,'+17.050s',6,58],
  ['Isack Hadjar','Red Bull Racing',8,true,'+23.772s',4,58],
  ['Pierre Gasly','Alpine',9,true,'+74.443s',2,58],
  ['Oliver Bearman','Haas F1 Team',10,true,'+83.174s',1,58],
  ['Franco Colapinto','Alpine',11,true,'+85.366s',0,58],
  ['Nico Hülkenberg','Audi',12,true,'+86.310s',0,58],
  ['Liam Lawson','Racing Bulls',13,true,'+86.852s',0,58],
  ['Carlos Sainz','Williams',14,true,'+1 lap',0,57],
  ['Rafael Câmara','Haas F1 Team',15,true,'+1 lap',0,57],
  ['Fernando Alonso','Aston Martin',16,true,'+1 lap',0,57],
  ['Alexander Albon','Williams',17,true,'+1 lap',0,57],
  ['Lance Stroll','Aston Martin',18,true,'+1 lap',0,57],
  ['Sergio Pérez','Cadillac',19,true,'+2 laps',0,56],
  ['Gabriel Bortoleto','Audi',null,false,'DNF',0,36],
  ['Valtteri Bottas','Cadillac',null,false,'DNF',0,23],
  ['Arvid Lindblad','Racing Bulls',null,false,'DNF',0,0]
];
const raceEntries = raceRows.map(([name,team,position,classified,status,points,laps]) => ({name,team,position,classified,status,points,laps}));
const qualifyingRows = [
  ['Isack Hadjar','Red Bull Racing'],['Kimi Antonelli','Mercedes'],['George Russell','Mercedes'],
  ['Max Verstappen','Red Bull Racing'],['Oscar Piastri','McLaren'],['Lewis Hamilton','Ferrari'],
  ['Lando Norris','McLaren'],['Charles Leclerc','Ferrari'],['Arvid Lindblad','Racing Bulls'],
  ['Liam Lawson','Racing Bulls'],['Pierre Gasly','Alpine'],['Nico Hülkenberg','Audi'],
  ['Franco Colapinto','Alpine'],['Oliver Bearman','Haas F1 Team'],['Carlos Sainz','Williams'],
  ['Gabriel Bortoleto','Audi'],['Alexander Albon','Williams'],['Rafael Câmara','Haas F1 Team'],
  ['Fernando Alonso','Aston Martin'],['Lance Stroll','Aston Martin'],['Valtteri Bottas','Cadillac'],
  ['Sergio Pérez','Cadillac']
];

input.checked_at = '2026-12-07';
input.model_version = 'weekend-bootstrap-1.0.9';
input.check_scope = 'Official Abu Dhabi Formula 1 final race, qualifying and championship-points sheets, including the published appeal notice; final 2026 MotoGP standings and calendar status; individual photo licences and current official news.';
input.f1.standings = [
  ['Kimi Antonelli','Mercedes',442],['Max Verstappen','Red Bull Racing',341],['George Russell','Mercedes',294],
  ['Lando Norris','McLaren',284],['Lewis Hamilton','Ferrari',283],['Charles Leclerc','Ferrari',262],
  ['Oscar Piastri','McLaren',200],['Isack Hadjar','Red Bull Racing',130],['Liam Lawson','Racing Bulls',91],
  ['Pierre Gasly','Alpine',54],['Arvid Lindblad','Racing Bulls',38],['Franco Colapinto','Alpine',35],
  ['Oliver Bearman','Haas F1 Team',24],['Gabriel Bortoleto','Audi',15],['Nico Hülkenberg','Audi',14],
  ['Carlos Sainz','Williams',11],['Esteban Ocon','Haas F1 Team',7],['Fernando Alonso','Aston Martin',7],
  ['Alexander Albon','Williams',5],['Yuki Tsunoda','Racing Bulls',1],['Ryo Hirakawa','Haas F1 Team',1],
  ['Lance Stroll','Aston Martin',0],['Valtteri Bottas','Cadillac',0],['Sergio Pérez','Cadillac',0],
  ['Rafael Câmara','Haas F1 Team',0]
];
input.f1.constructors = [
  ['Mercedes',736],['Ferrari',545],['Red Bull Racing',485],['McLaren',484],['Racing Bulls',116],
  ['Alpine',89],['Haas F1 Team',32],['Audi',29],['Williams',16],['Aston Martin',7],['Cadillac',0]
];
assert(!input.f1.rounds.some(r => r.round === 23));
input.f1.rounds.push({
  round:23,slug:'abu-dhabi',
  race:{
    entries:raceEntries,source_url:raceSource,
    source_sha256:'a696ef434830953fe21c96e69f3a5ddd73932d09df319d5c84af7910b477e249',
    source_checked_at:'2026-12-07',classification_complete:true,
    verified_fastest_lap:{who:'Max Verstappen',t:'1:27.335',extra:'lap 36; official GP fastest lap'},
    notes:'FIA final classification published 6 December. Lawson received five seconds for track limits and Norris five seconds for leaving the track and gaining a lasting advantage. The classification and championship points remain subject to McLaren’s notice of intention to appeal Stewards’ Document 62.'
  },
  qualifying:{
    entries:qualifyingRows.map(([name,team],i)=>({name,team,position:i+1})),source_url:qualifyingSource,
    source_sha256:'511df179cf4c4621fea83f6aa0362491eadc14642495673d14f883358e3b77d6',source_checked_at:'2026-12-07'
  }
});
input.f1.remaining_calendar = [];
input.entry_overrides = {f1:{},moto:{}};
input.entry_assumptions = 'Both 2026 championship seasons are complete, so no future entry assumptions affect the calculation. Final Formula 1 order and standings are the FIA-published position as at 7 December and remain subject to McLaren’s notice of intention to appeal Stewards’ Document 62.';
input.entry_sources = [
  'https://www.formula1.com/en/racing/2026',
  'https://www.motogp.com/en/calendar/2026',
  'https://www.formula1.com/en/results/2026/races/1302/abu-dhabi/race-result'
];
input.standings_sources.f1 = pointsSource;
input.standings_source_sha256.f1 = '3a4b3d1fd6922788a14f9d77be6c230b63a222dfe0190de11ce2ba16da94a2f4';
input.viewing_times = {
  sources:{f1:'https://www.formula1.com/en/racing/2026',moto:'https://www.motogp.com/en/calendar/2026'},
  sessions:{f1:[],moto:[]},
  conversion_note:'Both 2026 championship seasons are complete, so there is no remaining session to convert to Australia/Brisbane. The final Abu Dhabi timetable was previously checked in AEST.'
};

const pageBytes = fs.readFileSync(pagePath);
assert.equal(sha256(pageBytes), '9daea207e53f01f0075806f2fe987318cc9b7cde1adb32e074efe93a857c2434', 'Unexpected pre-maintenance page');
assert(!fs.existsSync(outputPath), 'Refusing to overwrite dated model input');
assert(!fs.existsSync(archivePath), 'Refusing to overwrite exact prior-page archive');
fs.copyFileSync(pagePath, archivePath);
fs.writeFileSync(outputPath, JSON.stringify(input, null, 2) + '\n');
console.log(`Wrote ${outputPath}`);
console.log(`Archived ${archivePath} (${sha256(fs.readFileSync(archivePath))})`);

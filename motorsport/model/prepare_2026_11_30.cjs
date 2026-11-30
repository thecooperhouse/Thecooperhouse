const fs = require('fs');
const path = require('path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const priorPath = path.join(__dirname, 'inputs-2026-11-23.json');
const outputPath = path.join(__dirname, 'inputs-2026-11-30.json');
const archivePath = path.join(root, 'index-v24-2026-11-30-before-maintenance.html');
const input = JSON.parse(fs.readFileSync(priorPath, 'utf8'));

const f1RaceSource = 'https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_final_race_classification.pdf';
const f1QualifyingSource = 'https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_final_qualifying_classification.pdf';
const f1PointsSource = 'https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_championship_points.pdf';
const motoRaceSource = 'https://resources.motogp.com/files/results/2026/VAL/MotoGP/RAC/Classification.pdf';
const motoSprintSource = 'https://resources.motogp.com/files/results/2026/VAL/MotoGP/SPR/Classification.pdf';
const motoStandingsSource = 'https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship';

const f1RaceRows = [
  ['Kimi Antonelli','Mercedes',1,true,'1:23:58.209',25,57],
  ['George Russell','Mercedes',2,true,'+31.476s',18,57],
  ['Oscar Piastri','McLaren',3,true,'+33.017s',15,57],
  ['Max Verstappen','Red Bull Racing',4,true,'+34.254s',12,57],
  ['Lando Norris','McLaren',5,true,'+39.131s',10,57],
  ['Lewis Hamilton','Ferrari',6,true,'+57.518s',8,57],
  ['Charles Leclerc','Ferrari',7,true,'+58.001s',6,57],
  ['Isack Hadjar','Red Bull Racing',8,true,'+59.323s',4,57],
  ['Liam Lawson','Racing Bulls',9,true,'+1 lap',2,56],
  ['Gabriel Bortoleto','Audi',10,true,'+1 lap',1,56],
  ['Oliver Bearman','Haas F1 Team',11,true,'+1 lap',0,56],
  ['Nico Hülkenberg','Audi',12,true,'+1 lap',0,56],
  ['Franco Colapinto','Alpine',13,true,'+1 lap',0,56],
  ['Pierre Gasly','Alpine',14,true,'+1 lap',0,56],
  ['Carlos Sainz','Williams',15,true,'+1 lap',0,56],
  ['Rafael Câmara','Haas F1 Team',16,true,'+1 lap',0,56],
  ['Alexander Albon','Williams',17,true,'+2 laps',0,55],
  ['Sergio Pérez','Cadillac',18,true,'+2 laps',0,55],
  ['Valtteri Bottas','Cadillac',19,true,'+3 laps',0,54],
  ['Fernando Alonso','Aston Martin',null,false,'DNF',0,34],
  ['Lance Stroll','Aston Martin',null,false,'DNF',0,25],
  ['Arvid Lindblad','Racing Bulls',null,false,'DNF',0,12]
];
const f1Entries = f1RaceRows.map(([name,team,position,classified,status,points,laps]) => ({name,team,position,classified,status,points,laps}));
const f1QualifyingRows = [
  ['George Russell','Mercedes',1],['Kimi Antonelli','Mercedes',2],['Lando Norris','McLaren',3],
  ['Oscar Piastri','McLaren',4],['Isack Hadjar','Red Bull Racing',5],['Max Verstappen','Red Bull Racing',6],
  ['Charles Leclerc','Ferrari',7],['Arvid Lindblad','Racing Bulls',8],['Lewis Hamilton','Ferrari',9],
  ['Liam Lawson','Racing Bulls',10],['Oliver Bearman','Haas F1 Team',11],['Pierre Gasly','Alpine',12],
  ['Gabriel Bortoleto','Audi',13],['Franco Colapinto','Alpine',14],['Rafael Câmara','Haas F1 Team',15],
  ['Nico Hülkenberg','Audi',16],['Carlos Sainz','Williams',17],['Alexander Albon','Williams',18],
  ['Fernando Alonso','Aston Martin',19],['Lance Stroll','Aston Martin',20],['Valtteri Bottas','Cadillac',21],
  ['Sergio Pérez','Cadillac',22]
];

const motoSprintRows = [
  ['Marco Bezzecchi',72,'Aprilia Racing',1,12,"18'01.139",'',12],
  ['Jorge Martín',89,'Aprilia Racing',2,9,"18'04.063",'2.924',12],
  ['Enea Bastianini',23,'KTM Tech3',3,7,"18'04.898",'3.759',12],
  ['Ai Ogura',79,'Trackhouse Aprilia',4,6,"18'05.085",'3.946',12],
  ['Fabio Di Giannantonio',49,'VR46 Ducati',5,5,"18'06.201",'5.062',12],
  ['Álex Márquez',73,'Gresini Ducati',6,4,"18'06.514",'5.375',12],
  ['Pedro Acosta',37,'Red Bull KTM',7,3,"18'09.169",'8.030',12],
  ['Brad Binder',33,'Red Bull KTM',8,2,"18'10.543",'9.404',12],
  ['Pol Espargaró',44,'KTM Tech3',9,1,"18'11.803",'10.664',12],
  ['Joan Mir',36,'Honda HRC',10,0,"18'12.504",'11.365',12],
  ['Fabio Quartararo',20,'Monster Yamaha',11,0,"18'13.098",'11.959',12],
  ['Diogo Moreira',11,'LCR Honda',12,0,"18'13.673",'12.534',12],
  ['Marc Márquez',93,'Ducati Lenovo',13,0,"18'13.836",'12.697',12],
  ['Luca Marini',10,'Honda HRC',14,0,"18'14.220",'13.081',12],
  ['Johann Zarco',5,'LCR Honda',15,0,"18'14.349",'13.210',12],
  ['Jack Miller',43,'Pramac Yamaha',16,0,"18'16.165",'15.026',12],
  ['Álex Rins',42,'Monster Yamaha',17,0,"18'16.297",'15.158',12],
  ['Iker Lecuona',27,'Ducati Lenovo',18,0,"18'16.540",'15.401',12],
  ['Franco Morbidelli',21,'VR46 Ducati',19,0,"18'19.595",'18.456',12],
  ['Augusto Fernández',47,'Pramac Yamaha',20,0,"18'23.784",'22.645',12],
  ['Raúl Fernández',25,'Trackhouse Aprilia',21,0,"18'23.892",'22.753',12],
  ['Fermín Aldeguer',54,'Gresini Ducati',null,0,"13'34.902",'3 laps',9,'DNF']
];
const motoRaceRows = [
  ['Raúl Fernández',25,'Trackhouse Aprilia',1,25,"40'46.900",'',27],
  ['Marc Márquez',93,'Ducati Lenovo',2,20,"40'49.100",'2.200',27],
  ['Pedro Acosta',37,'Red Bull KTM',3,16,"40'49.318",'2.418',27],
  ['Marco Bezzecchi',72,'Aprilia Racing',4,13,"40'50.560",'3.660',27],
  ['Jorge Martín',89,'Aprilia Racing',5,11,"40'54.455",'7.555',27],
  ['Ai Ogura',79,'Trackhouse Aprilia',6,10,"40'57.209",'10.309',27],
  ['Fermín Aldeguer',54,'Gresini Ducati',7,9,"40'58.587",'11.687',27],
  ['Enea Bastianini',23,'KTM Tech3',8,8,"41'03.174",'16.274',27],
  ['Fabio Di Giannantonio',49,'VR46 Ducati',9,7,"41'05.493",'18.593',27],
  ['Joan Mir',36,'Honda HRC',10,6,"41'07.208",'20.308',27],
  ['Pol Espargaró',44,'KTM Tech3',11,5,"41'10.444",'23.544',27],
  ['Diogo Moreira',11,'LCR Honda',12,4,"41'11.171",'24.271',27],
  ['Johann Zarco',5,'LCR Honda',13,3,"41'11.587",'24.687',27],
  ['Fabio Quartararo',20,'Monster Yamaha',14,2,"41'11.676",'24.776',27],
  ['Luca Marini',10,'Honda HRC',15,1,"41'15.210",'28.310',27],
  ['Franco Morbidelli',21,'VR46 Ducati',16,0,"41'19.948",'33.048',27],
  ['Brad Binder',33,'Red Bull KTM',17,0,"41'23.066",'36.166',27],
  ['Álex Rins',42,'Monster Yamaha',18,0,"41'29.880",'42.980',27],
  ['Augusto Fernández',47,'Pramac Yamaha',19,0,"41'30.220",'43.320',27],
  ['Jack Miller',43,'Pramac Yamaha',20,0,"41'45.264",'58.364',27],
  ['Iker Lecuona',27,'Ducati Lenovo',null,0,"8'30.404",'22 laps',5,'DNF']
];
function motoEntries(rows) {
  return rows.map(([name,number,team,position,points,time,gap,laps,status]) => ({
    name,number,team,position,points,time,gap,classified:Boolean(position),laps,...(status ? {status} : {})
  }));
}

input.checked_at = '2026-11-30';
input.model_version = 'weekend-bootstrap-1.0.8';
input.check_scope = 'Official Qatar F1 final race, qualifying and championship points; official Valencia MotoGP Sprint, GP and final riders standings; remaining calendars, Brisbane session conversions, individual photo licences and current confirmed news.';

input.f1.standings = [
  ['Kimi Antonelli','Mercedes',427],['Max Verstappen','Red Bull Racing',316],['George Russell','Mercedes',282],
  ['Lewis Hamilton','Ferrari',275],['Lando Norris','McLaren',274],['Charles Leclerc','Ferrari',256],
  ['Oscar Piastri','McLaren',182],['Isack Hadjar','Red Bull Racing',126],['Liam Lawson','Racing Bulls',91],
  ['Pierre Gasly','Alpine',52],['Arvid Lindblad','Racing Bulls',38],['Franco Colapinto','Alpine',35],
  ['Oliver Bearman','Haas F1 Team',23],['Gabriel Bortoleto','Audi',15],['Nico Hülkenberg','Audi',14],
  ['Carlos Sainz','Williams',11],['Esteban Ocon','Haas F1 Team',7],['Fernando Alonso','Aston Martin',7],
  ['Alexander Albon','Williams',5],['Yuki Tsunoda','Racing Bulls',1],['Ryo Hirakawa','Haas F1 Team',1],
  ['Lance Stroll','Aston Martin',0],['Valtteri Bottas','Cadillac',0],['Sergio Pérez','Cadillac',0],
  ['Rafael Câmara','Haas F1 Team',0]
];
input.f1.constructors = [
  ['Mercedes',709],['Ferrari',531],['Red Bull Racing',456],['McLaren',456],['Racing Bulls',116],
  ['Alpine',87],['Haas F1 Team',31],['Audi',29],['Williams',16],['Aston Martin',7],['Cadillac',0]
];
assert(!input.f1.rounds.some(r => r.round === 22));
input.f1.rounds.push({
  round:22,slug:'qatar',
  race:{entries:f1Entries,source_url:f1RaceSource,source_sha256:'b352e624a8d164b6adb33677a6160e0836c38b9718808633908403388da81168',source_checked_at:'2026-11-30',classification_complete:true,verified_fastest_lap:{who:'Kimi Antonelli',t:'1:25.407',extra:'lap 37; official GP fastest lap'},notes:'Final FIA order. A separate steward decision fined Aston Martin for an unsafe pit release involving Car 18; it did not alter the classification.'},
  qualifying:{entries:f1QualifyingRows.map(([name,team,position])=>({name,team,position})),source_url:f1QualifyingSource,source_sha256:'c58f6f451e31507d677acc014ad576b25e4f5a96346a03b8972712f02dfa6631',source_checked_at:'2026-11-30'}
});
input.f1.remaining_calendar = input.f1.remaining_calendar.filter(e => e.rd > 22);

input.moto.standings = [
  ['Marc Márquez','Ducati Lenovo',459],['Marco Bezzecchi','Aprilia Racing',419],['Jorge Martín','Aprilia Racing',416],
  ['Pedro Acosta','Red Bull KTM',334],['Ai Ogura','Trackhouse Aprilia',325],['Fabio Di Giannantonio','VR46 Ducati',310],
  ['Raúl Fernández','Trackhouse Aprilia',308],['Álex Márquez','Gresini Ducati',208],['Francesco Bagnaia','Ducati Lenovo',173],
  ['Enea Bastianini','KTM Tech3',167],['Fermín Aldeguer','Gresini Ducati',148],['Brad Binder','Red Bull KTM',129],
  ['Luca Marini','Honda HRC',125],['Fabio Quartararo','Monster Yamaha',87],['Diogo Moreira','LCR Honda',82],
  ['Franco Morbidelli','VR46 Ducati',71],['Johann Zarco','LCR Honda',66],['Joan Mir','Honda HRC',39],
  ['Jack Miller','Pramac Yamaha',34],['Álex Rins','Monster Yamaha',31],['Iker Lecuona','Ducati Lenovo',25],
  ['Toprak Razgatlıoğlu','Pramac Yamaha',18],['Maverick Viñales','KTM Tech3',17],['Pol Espargaró','KTM Tech3',11],
  ['Augusto Fernández','Pramac Yamaha',6],['Somkiat Chantra','Honda HRC (sub)',3],['Takaaki Nakagami','Honda HRC (sub)',3],
  ['Jake Dixon','Honda HRC (sub)',2],['Cal Crutchlow','LCR Honda (sub)',0],['Jonas Folger','KTM Tech3 (sub)',0],
  ['Lorenzo Savadori','Trackhouse Aprilia (wildcard / sub)',0],['Michele Pirro','Gresini Ducati (sub)',0],['Aleix Espargaró','Honda HRC (sub)',0]
];
assert(!input.moto.rounds.some(r => r.round === 22));
input.moto.rounds.push({
  round:22,slug:'val',
  sprint:{entries:motoEntries(motoSprintRows),source_url:motoSprintSource,source_sha256:'8768c200e5db82fd0b3f9f1e39b6fc58edefad2bbe2c856cc110074657a41978',source_checked_at:'2026-11-30',classification_complete:true,laps:12,verified_fastest_lap:{who:'Marco Bezzecchi',t:'1:28.888',extra:'lap 2; Sprint lap, not the GP race-lap record'},notes:'Official 12-lap Sprint classification. Marc Márquez served both long-lap penalties for an incorrect start procedure; Fermín Aldeguer is the only unclassified rider after a crash.'},
  race:{entries:motoEntries(motoRaceRows),source_url:motoRaceSource,source_sha256:'69713edf453735cf55f4ec33ab6f0bf60a453116dd898802881e9ad7ee8b850e',source_checked_at:'2026-11-30',classification_complete:true,laps:27,verified_fastest_lap:{who:'Raúl Fernández',t:'1:29.458',extra:'lap 3; new official GP race-lap record'},notes:'Official 27-lap classification. Ogura completed a one-position drop for causing contact and Zarco served a long-lap penalty. Lecuona retired; Álex Márquez withdrew before the GP on medical grounds.'}
});
input.moto.remaining_calendar = [];

input.entry_overrides = {f1:{'23':{'Esteban Ocon':'Rafael Câmara'}},moto:{}};
input.entry_assumptions = 'Haas confirmed Rafael Câmara for Abu Dhabi after Esteban Ocon left the team; the model forces Ocon to zero and does not assign individual substitute points. MotoGP has no remaining 2026 championship sessions, so its entry assumptions no longer affect the forecast. Both riders titles and the F1 constructors title were already clinched before this run.';
input.entry_sources = [
  'https://www.formula1.com/en/latest/article/haas-confirm-camara-will-drive-for-the-team-in-final-races-of-2026.2wYY9ymhyqr7rXcuK6S7bj',
  'https://www.formula1.com/en/latest/article/formula-1-etihad-airways-abu-dhabi-grand-prix-2026.5mmDojxBdiltjPgeIxAKOq',
  'https://www.motogp.com/en/calendar/2026'
];
input.standings_sources = {f1:f1PointsSource,moto:motoStandingsSource};
input.standings_source_sha256 = {f1:'68be6099f51d63350d277a718dad93e8295ff17145b0f4242653fa08ec1e25c9',moto:'8d3827823a123fc780e51d1a91db7337be0b56265f51a136cc139bc031f0ee34'};
input.viewing_times = {
  sources:{
    f1:'https://www.formula1.com/en/latest/article/formula-1-etihad-airways-abu-dhabi-grand-prix-2026.5mmDojxBdiltjPgeIxAKOq',
    moto:'https://www.motogp.com/en/calendar/2026'
  },
  sessions:{
    f1:[
      {session:'Practice 1',brisbane:'2026-12-04T19:30:00+10:00',display:'Fri 4 Dec · 7:30 PM'},
      {session:'Practice 2',brisbane:'2026-12-04T23:00:00+10:00',display:'Fri 4 Dec · 11:00 PM'},
      {session:'Practice 3',brisbane:'2026-12-05T20:30:00+10:00',display:'Sat 5 Dec · 8:30 PM'},
      {session:'Qualifying',brisbane:'2026-12-06T00:00:00+10:00',display:'Sun 6 Dec · 12:00 AM'},
      {session:'Grand Prix',brisbane:'2026-12-06T23:00:00+10:00',display:'Sun 6 Dec · 11:00 PM'}
    ],
    moto:[]
  },
  conversion_note:'Abu Dhabi track time is GST, UTC+4 (Brisbane +6 hours). The qualifying date rollover to Sunday in Brisbane was checked independently. MotoGP has no remaining 2026 championship sessions.'
};

assert(!fs.existsSync(outputPath), 'Refusing to overwrite dated model input');
assert(!fs.existsSync(archivePath), 'Refusing to overwrite exact prior-page archive');
fs.copyFileSync(path.join(root, 'index.html'), archivePath);
fs.writeFileSync(outputPath, JSON.stringify(input, null, 2) + '\n');
console.log(`Wrote ${outputPath}`);
console.log(`Archived ${archivePath}`);

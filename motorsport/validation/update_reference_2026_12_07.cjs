const fs = require('fs');
const path = require('path');

const reference = {
  verified_date_brisbane:'2026-12-07',
  data_as_of:'2026-12-06',
  note:'Independent official final-season snapshot after the Abu Dhabi Formula 1 finale and Valencia MotoGP finale. Equal-point order follows the official tables; totals reconcile to every published points-scoring session. The FIA Formula 1 tables remain subject to McLaren’s notice of intention to appeal Stewards’ Document 62.',
  tables:{
    f1:{
      source:'https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf',
      rows:[
        ['Kimi Antonelli',442],['Max Verstappen',341],['George Russell',294],['Lando Norris',284],
        ['Lewis Hamilton',283],['Charles Leclerc',262],['Oscar Piastri',200],['Isack Hadjar',130],
        ['Liam Lawson',91],['Pierre Gasly',54],['Arvid Lindblad',38],['Franco Colapinto',35],
        ['Oliver Bearman',24],['Gabriel Bortoleto',15],['Nico Hülkenberg',14],['Carlos Sainz',11],
        ['Esteban Ocon',7],['Fernando Alonso',7],['Alexander Albon',5],['Yuki Tsunoda',1],
        ['Ryo Hirakawa',1],['Lance Stroll',0],['Valtteri Bottas',0],['Sergio Pérez',0],['Rafael Câmara',0]
      ]
    },
    constructors:{
      source:'https://www.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf',
      rows:[['Mercedes',736],['Ferrari',545],['Red Bull Racing',485],['McLaren',484],['Racing Bulls',116],['Alpine',89],['Haas F1 Team',32],['Audi',29],['Williams',16],['Aston Martin',7],['Cadillac',0]]
    },
    moto:{
      source:'https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship',
      rows:[
        ['Marc Márquez',459],['Marco Bezzecchi',419],['Jorge Martín',416],['Pedro Acosta',334],
        ['Ai Ogura',325],['Fabio Di Giannantonio',310],['Raúl Fernández',308],['Álex Márquez',208],
        ['Francesco Bagnaia',173],['Enea Bastianini',167],['Fermín Aldeguer',148],['Brad Binder',129],
        ['Luca Marini',125],['Fabio Quartararo',87],['Diogo Moreira',82],['Franco Morbidelli',71],
        ['Johann Zarco',66],['Joan Mir',39],['Jack Miller',34],['Álex Rins',31],['Iker Lecuona',25],
        ['Toprak Razgatlıoğlu',18],['Maverick Viñales',17],['Pol Espargaró',11],['Augusto Fernández',6],
        ['Somkiat Chantra',3],['Takaaki Nakagami',3],['Jake Dixon',2],['Cal Crutchlow',0],
        ['Jonas Folger',0],['Lorenzo Savadori',0],['Michele Pirro',0],['Aleix Espargaró',0]
      ]
    }
  }
};

const target = path.join(__dirname, 'standings-reference.json');
fs.writeFileSync(target, JSON.stringify(reference, null, 2) + '\n');
console.log(`Updated ${target}`);

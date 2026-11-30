const fs = require('fs');
const path = require('path');

const reference = {
  verified_date_brisbane:'2026-11-30',
  data_as_of:'2026-11-29',
  note:'Independent official ranking snapshot after the Qatar Formula 1 and Valencia MotoGP weekends. Equal-point order is preserved from the official tables; total points reconcile to every published points-scoring session.',
  tables:{
    f1:{
      source:'https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_championship_points.pdf',
      rows:[
        ['Kimi Antonelli',427],['Max Verstappen',316],['George Russell',282],['Lewis Hamilton',275],
        ['Lando Norris',274],['Charles Leclerc',256],['Oscar Piastri',182],['Isack Hadjar',126],
        ['Liam Lawson',91],['Pierre Gasly',52],['Arvid Lindblad',38],['Franco Colapinto',35],
        ['Oliver Bearman',23],['Gabriel Bortoleto',15],['Nico Hülkenberg',14],['Carlos Sainz',11],
        ['Esteban Ocon',7],['Fernando Alonso',7],['Alexander Albon',5],['Yuki Tsunoda',1],
        ['Ryo Hirakawa',1],['Lance Stroll',0],['Valtteri Bottas',0],['Sergio Pérez',0],['Rafael Câmara',0]
      ]
    },
    constructors:{
      source:'https://www.fia.com/system/files/decision-document/2026_qatar_grand_prix_-_championship_points.pdf',
      rows:[['Mercedes',709],['Ferrari',531],['Red Bull Racing',456],['McLaren',456],['Racing Bulls',116],['Alpine',87],['Haas F1 Team',31],['Audi',29],['Williams',16],['Aston Martin',7],['Cadillac',0]]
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

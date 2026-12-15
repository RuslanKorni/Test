//callbacks
// const doMath = function (a, b, callback) {
//   const result = callback(a, b);

//   console.log(result);
// };

// const add = function (x, y) {
//   return x + y;
// };

// const sub = function (x, y) {
//   return x - y;
// };

// doMath(5, 5, add);
// doMath(10, 5, sub);
//?-------------------------------------------------------------------
// map()
// const numbers = [1, 2, 5, 6, 7, 10];
// const doebleNums = numbers.map(number => {
//   return number * 2;
// });
// console.log(number);
// console.log(doebleNums);

const players = [
  { id: 'player-1', name: 'Mango', timePlayed: 310, points: 54, online: false },
  { id: 'player-2', name: 'Poly', timePlayed: 470, points: 92, online: true },
  { id: 'player-3', name: 'Kiwi', timePlayed: 230, points: 48, online: true },
  { id: 'player-4', name: 'Ajax', timePlayed: 150, points: 71, online: false },
  { id: 'player-5', name: 'Chelsy', timePlayed: 80, points: 48, online: true },
];

//Получаем кол-во всех игроков
// const playerNames = players.map(player => {
//   return player.name;
// });
// console.log(playerNames);

// список ID с использованием стрелочной функции с неявным возвратом
// const pleyerIds = players.map(player => player.id);
// console.log(pleyerIds);

// Увеличить количество поинтов каждого игрока на 10%
// const updatePleyers = players.map(player => ({
//   ...player,
//   points: player.points * 1.1,
// }));
// console.table(updatePleyers);
// console.log(updatePleyers);

//Увеличение кол-ва часов игрока по Id
// const playerIdToUpdate = 'player-3';
// const playerUpdateTime = players.map(player => {
//   console.log(player);
//   if (playerIdToUpdate === player.id) {
//     return {
//       ...player,
//       timePlayed: player.timePlayed + 100,
//     };
//   }
//   return player;
// });
// console.log(playerUpdateTime);

/*
 * Array.prototype.find()
 * - используюетс для поиска уникальных элементов
 * - Поэлементно перебирает оригинальный массив
 * - Возвращает первый элемент удовлетворяющий условию или undefined
 */

// const number
// console.log(number);

const players = [
  { id: 'player-1', name: 'Mango', timePlayed: 310, points: 54, online: false },
  { id: 'player-2', name: 'Poly', timePlayed: 470, points: 92, online: true },
  { id: 'player-3', name: 'Kiwi', timePlayed: 230, points: 48, online: true },
  { id: 'player-4', name: 'Ajax', timePlayed: 150, points: 71, online: false },
  { id: 'player-5', name: 'Chelsy', timePlayed: 280, points: 48, online: true },
];

//Найти игрока по id
const playerIdToFind = 'player-3';

const playerWithId = players.find(player => player.id === playerIdToFind);
console.log('Игрок найден: ', playerWithId);

// Поиск игрока по имени
const playerNameToFind = 'Poly';

const playerWithName = players.find(({ name }) => name === playerNameToFind);
console.log(`Игрок ${playerNameToFind} найден`);

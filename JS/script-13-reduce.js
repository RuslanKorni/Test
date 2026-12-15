/*
 * Array.prototype.reduce()
 * - Поэлементо перебирает оригинальный массив
 * - Возвращает что угодно 🤯
 * - Заменяет всё на свете, но использовать нужно с умом
 */
// const numbers = [1, 34, 55, 76, 10];
// const total = numbers.reduce((acc, number) => {
//   return acc + number;
// }, 0);
// console.log(`Total: ${total}`);

// Посчитать общую сумму зп

// const salary = {
//   mongo: 150,
//   poly: 260,
//   ajax: 350,
// };

// const totalSalary = Object.values(salary).reduce(
//   (acc, salar) => acc + salar,
//   0
// );
// console.log(`Total salary: ${totalSalary}`);

//Посчитать общее кол-во часов игроков
const players = [
  { id: 'player-1', name: 'Mango', timePlayed: 310, points: 54, online: false },
  { id: 'player-2', name: 'Poly', timePlayed: 470, points: 92, online: true },
  { id: 'player-3', name: 'Kiwi', timePlayed: 230, points: 48, online: true },
  { id: 'player-4', name: 'Ajax', timePlayed: 150, points: 71, online: false },
  { id: 'player-5', name: 'Chelsy', timePlayed: 280, points: 48, online: true },
];

const totalTimePlayed = players.reduce(
  (acc, { timePlayed }) => acc + timePlayed,
  0
);
console.log(`Total time: ${totalTimePlayed}`);

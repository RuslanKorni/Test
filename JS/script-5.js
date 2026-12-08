// const friends = ['Miki', 'Poly', 'Ajax', 'Bob'];
// console.table(friends);

// for (let i = 0; i < friends.length; i += 1) {
//   console.log(friends[i]);
// } данный метод в случае если нужно изменить элемент массива

// for (const friend of friends) {
//   if (friend === 'Miki') {
//     console.log(`${friend} ты идиот`);
//   }
// } for ofИспользовать в задачах где не нужен индекс или мне не нужно изменять элемент в массиве

//! ------------------------ Задачи ----------------

//* Задача 1. Посчитать общую сумму покупок в корзине
// 1. перебрать массив
// 2. сздать переменную до цикла(так как переменная внутри цикла видна только внутри этого цикла)
// const cart = [100, 200, 500, 2500, 17, 220, 34];
// let total = 0;

// for (let i = 0; i < cart.length; i += 1) {
//   total += cart[i];
// }
// console.log(`Общая сумма покупок - ${total}$`);

//*напиши скрипт который подсчитывает сумму всех четкныих чисел в массиве
//* Отдельно сделать вывод суммы всех не четных чисел
const numbers = [1, 5, 8, 9, 12, 4, 15, 27, 30, 18, 11, 28];
let totalOdd = 0;
let totalEven = 0;
// 1. перебрать массив
// 2. создать переменную totalNum до цикла
// 3. проверить четное ли число
// 4. если да, приплюсовать к totalEven / нет, приплюсовать к  totalOdd

// for (const number of numbers) {
//   if (number % 2 === 0) {
//     totalEven += number;
//   } else {
//     totalOdd += number;
//   }
// }
// console.log(`Сумма четных чисел - ${totalEven}`);
// console.log(`Сумма не четных чисел - ${totalOdd}`);

//! использование логики от обратоного + continue
// for (const number of numbers) {
//   if (number % 2 !== 0) {
//     console.log('Эту итерацию нужно пропустить', number);
//     continue;
//   }
//   console.log('четное!', number);
//   totalEven += number;
// }
// console.log(`Сумма четных чисел - ${totalEven}`);

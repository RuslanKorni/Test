// /*
//  * Напиши скрипт поиска самого маленького числа в массиве,
//  * при условии что числа уникальные (не повторяются).
//  */

// const numbers = [51, 18, 13, 24, 7, 85, 19];
// let smallestNumber = numbers[0];

// for (const number of numbers) {
//   console.log(number);
//   if (number < smallestNumber) {
//     smallestNumber = number;
//   }
// }
// console.log('smallestNumber:', smallestNumber);

//! Задача slug
const title = 'Top 10 benefits of React framework';
// const normalizedTitle = title.toLowerCase();
// console.log(normalizedTitle);

// const words = normalizedTitle.split(' ');
// console.log(words);

// const slug = words.join('-');
// console.log(slug);
//? Использование цпочки вызовов
// const slug1 = title.toLowerCase().split(' ').join('-');
// console.log(slug1);

const changeCase = function (title) {
  const slug = title.toLowerCase().split(' ').join('-');
  return slug;
};
console.log(changeCase(title));
//! Задача сумма массивов
/*
 * Напиши скрипт который считает сумму элементов двух массивов.
 */

const array1 = [30, 350, 300, 8, 90];
const array2 = [40, 57, 3, 4];
// let total = 0;

// const numbers = array1.concat(array2);

// for (const number of numbers) {
//   total += number;
// }
// console.log('Total:', total);

const calcSum = function (ar1, ar2) {
  const numbers = ar1.concat(ar2);
  let total = 0;

  for (const number of numbers) {
    total += number;
  }
  return total;
};
// console.log('Total: ', calcSum(array1, array2));
// console.log(
//   'Total: ',
//   calcSum([23, 3, 4, 4, 5, 5, 6, 6, 7, 7], [23, 56, 67, 56, 89, 9000])
// );

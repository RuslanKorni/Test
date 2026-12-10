/*
 * Напиши функцию calculateTotalPrice(items)
 * которая принимает массив цен (чисел) и возвращает их сумму
 */

const cart = [54, 28, 105, 70, 92, 17, 120, 12, 25, 90];
// let total = 0;

// for (const value of cart) {
//   total += value;
// }

// console.log('Total: ', total);

const calculateTotalPrice = function (items) {
  console.log(items);
  let total = 0;
  for (const item of items) {
    total += item;
  }
  return total;
};

// console.log(calculateTotalPrice(cart)); // 6
// console.log(calculateTotalPrice([5, 10, 15, 20])); // 50
// console.log(calculateTotalPrice([100, 200, 300])); // 600

//! find login
//Напиши функцию findLogin(allLogins, login) для поиска логина
// * - Если логина нет, вывести сообщение 'Пользователь [логин] не найден.'
//  * - Если нашли логин, вывести сообщение 'Пользователь [логин] найден.'

const logins = ['m4ngoDoge', 'k1widab3st', 'poly1scute', 'aj4xth3m4n'];
const loginToFind = 'poly1scute';

// const hasLogin = logins.includes(loginToFind);
// const message = hasLogin
//   ? `Пользователь ${loginToFind} найден`
//   : `Пользователь ${loginToFind} не найден`;
// console.log(message);

const findLogin = function (allLogins, login) {
  const hasLogin = logins.includes(loginToFind);
  const message = hasLogin
    ? `Пользователь ${loginToFind} найден`
    : `Пользователь ${loginToFind} не найден`;
  return message;
};
// console.log(findLogin(logins, loginToFind));

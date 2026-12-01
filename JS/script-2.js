// цикл for (если нужно кусочек кода выполнить произвол. кол-во раз)
// for (инициализация, условие, пост - выражение){
//     // тело цикла
// }

// for (let i = 0; i < 5; i += 1) {
//   console.log(i);
// }
//? Задачи
/*
 * Напиши скрипт который подсчитывает общую сумму зарплат работников.
 * Кол-во работников хранится в перемнной employees.
 * Зарплата каждого работника это случайное число от 500 до 5000
 * Записать сумму в переменную totalSalary и вывести в консоль
 */

// 1. сделать вары
const minSalary = 500;
const maxSalary = 5000;
const employees = 4;
let totalSalary = 0;
// 2. перебрать работников в цикле
for (let i = 1; i <= employees; i += 1) {
  const salary = Math.floor(
    Math.random() * (maxSalary - minSalary + 1) + minSalary
  );
  console.log(`ЗП работника ${i} - ${salary}`);
  totalSalary += salary;
}

console.log(`Общая сумма зарплат: ${totalSalary}`);

// 3. сгнерить случайную зп
// 4. прибавить к тоталу
// 5. лог

/*
 * Создание промиса
 * - Класс Promise
 * - resolve
 * - reject
 * - Promise.prototype.then(onResolve, onReject)
 */

//
//

const promise = new Promise((resolve, reject) => {
  const canFulFill = Math.random() > 0.5;

  setTimeout(() => {
    if (canFulFill) {
      resolve('Промис выполнился успешно, с результатом (исполнен, fulfilled)');
    }

    reject('Промис выполнился с ошибкой (отклонён, rejected)');
  }, 1000);
});
console.log(promise);
// promise.then(
//   result => console.log(`✅ ${result}`),
//   error => console.log(`❌ ${error}`)
// );

// promise.then(onFulFilled, onRejected);

function onFulFilled(result) {
  console.log(`✅ ${result}`);
}

function onRejected(error) {
  console.log(`❌ ${error}`);
}
/*
 * Цепочки промисов (chaining)
 * Promise.prototype.catch(error)
 * Promise.prototype.finally()
 */

promise
  .then(onFulFilled)
  .then(x => {
    console.log(x);
    return 10;
  })
  .then(y => console.log(y))
  .catch(error => console.log(error))
  .finally('Я выполнюсь в любом случае');

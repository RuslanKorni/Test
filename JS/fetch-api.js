/*
 * - HTTP-запросы в браузере
 *   - Fetch API
 *   - Вкладка Network
 *   - HTTP-методы
 *   - Заголовки
 *   - MIME-типы
 *   - Параметры запроса
 * - Документация REST API
 * - Обработка 404 с fetch
 * - Аутентификация
 * - Библиотеки-обёртки
 * - https://pokeapi.co
 */

// const pokemon = fetch('https://pokeapi.co/api/v2/pokemon/1/');
// console.log(pokemon);//возвращает промис

fetch('https://pokeapi.co/api/v2/pokemon/2')
  .then(response => {
    // console.log(response.json());
    return response.json();
  })
  .then(pokemon => {
    console.log(pokemon);
  })
  .catch(error => {
    console.log(error);
  });

[← Все задачи](../README.md) · Лёгкий уровень

# Задача 6. Надёжная обёртка `getJson` ★

Напишите функцию `getJson(url)`, которая делает запрос и возвращает разобранный JSON. Если сервер ответил кодом не из диапазона 200–299, функция должна выбросить ошибку `"Ошибка <код>: <url>"`.

Эта функция понадобится почти во всех следующих задачах.

```js
async function getJson(url) {
  // your code
}

const user = await getJson("https://jsonplaceholder.typicode.com/users/1");
console.log(user.name);   // "Leanne Graham"

try {
  await getJson("https://jsonplaceholder.typicode.com/users/999");
} catch (error) {
  console.log(error.message);  // "Ошибка 404: https://jsonplaceholder.typicode.com/users/999"
}

try {
  await getJson("https://rickandmortyapi.com/api/character/99999");
} catch (error) {
  console.log(error.message);  // "Ошибка 404: https://rickandmortyapi.com/api/character/99999"
}
```

<details>
<summary>Подсказка</summary>

`fetch` отклоняется только при сетевой ошибке. Код ответа сервера проверяется через `response.ok` (урок 3, раздел 10).

</details>

<details>
<summary>Решение</summary>

```js
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Ошибка ${response.status}: ${url}`);
  }
  return response.json();
}
```

Теперь и сетевые ошибки, и ошибки сервера ловятся одним `try/catch` у вызывающего кода.

</details>

[← Все задачи](../README.md) · Лёгкий уровень

# Задача 9. Найдите и исправьте баги ★

В каждой из трёх функций есть ошибки, связанные с асинхронностью. Найдите их, объясните, что пойдёт не так при запуске, и исправьте. `getJson` — из задачи 6.

```js
const JP = "https://jsonplaceholder.typicode.com";
const RM = "https://rickandmortyapi.com/api";

// 1. Должна вернуть массив заголовков постов пользователя
async function getPostTitles(userId) {
  const response = fetch(`${JP}/posts?userId=${userId}`);
  const posts = response.json();
  return posts.map((p) => { p.title });
}

// 2. Должна вывести email пользователя
function getUserEmail(id) {
  fetch(`${JP}/users/${id}`)
    .then((r) => { r.json() })
    .then((user) => console.log(user.email));
}

// 3. Должна вывести имена персонажей по порядку, а затем «Все персонажи выведены»
async function printCharacters(ids) {
  ids.forEach(async (id) => {
    const c = await getJson(`${RM}/character/${id}`);
    console.log(c.name);
  });
  console.log("Все персонажи выведены");
}
```

<details>
<summary>Подсказка</summary>

Всего ошибок пять: два забытых `await`, два забытых `return` (один в `map`, другой в `then`) и `await` внутри `forEach`. Ещё одна проблема — функция 2 не возвращает промис, поэтому снаружи её нельзя дождаться.

</details>

<details>
<summary>Решение</summary>

**Что происходит при запуске:**

1. `TypeError: response.json is not a function`. Без `await` в `response` лежит промис, а у промиса нет метода `json`.
2. `TypeError: Cannot read properties of undefined (reading 'email')`. Первый `then` с фигурными скобками без `return` передаёт дальше `undefined`.
3. «Все персонажи выведены» печатается **первым**, а имена появляются потом и в случайном порядке: `forEach` не ждёт асинхронные колбэки.

**Исправления:**

```js
async function getPostTitles(userId) {
  const response = await fetch(`${JP}/posts?userId=${userId}`);
  const posts = await response.json();
  return posts.map((p) => p.title);
}

function getUserEmail(id) {
  return fetch(`${JP}/users/${id}`)
    .then((r) => r.json())
    .then((user) => console.log(user.email));   // "Sincere@april.biz"
}

async function printCharacters(ids) {
  for (const id of ids) {
    const c = await getJson(`${RM}/character/${id}`);
    console.log(c.name);
  }
  console.log("Все персонажи выведены");
}
```

</details>

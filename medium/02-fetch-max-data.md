[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 2. Максимум данных ★★

*Вариант задачи с собеседования.*

Есть четыре асинхронные функции, каждая может завершиться ошибкой:

```js
// Имитация: каждая функция падает с вероятностью 20%
const maybe = (value, name) => new Promise((resolve, reject) => {
  setTimeout(() => (Math.random() < 0.8 ? resolve(value) : reject(new Error(name))), 100);
});

const getAuth = () => maybe("token-123", "auth");               // → token
const getUser = (token) => maybe(42, "user");                   // → userId
const getOrder = (token, userId) => maybe({ id: 7, total: 1500 }, "order"); // → order
const getData = (token) => maybe({ theme: "dark" }, "data");    // → data
```

Зависимости такие: всем нужен `token`, а `getOrder` — ещё и `userId`. Напишите `fetchData()`, которая возвращает объект с **максимумом** полученной информации `{ token, userId, order, data }`: поля, которые не удалось получить, просто отсутствуют. Если не удалось получить даже `token`, функция возвращает `null`. Независимые запросы должны выполняться параллельно.

```js
async function fetchData() {
  // your code
}

console.log(await fetchData());
// { token: "token-123", data: { theme: "dark" }, userId: 42, order: { id: 7, total: 1500 } }
// или, например: { token: "token-123", data: { theme: "dark" } }  — getUser упал
// или: null  — getAuth упал
```

Запустите функцию 10–15 раз и посмотрите на разные исходы.

<details>
<summary>Подсказка</summary>

Нарисуйте граф зависимостей: `getAuth` → (`getUser` → `getOrder`) и `getData`. `getUser` и `getData` независимы — их можно запустить вместе через `Promise.allSettled`, чтобы падение одного не мешало другому.

</details>

<details>
<summary>Решение</summary>

```js
async function fetchData() {
  let token;
  try {
    token = await getAuth();
  } catch {
    return null;
  }

  const result = { token };
  const [userRes, dataRes] = await Promise.allSettled([getUser(token), getData(token)]);

  if (dataRes.status === "fulfilled") result.data = dataRes.value;
  if (userRes.status === "fulfilled") {
    result.userId = userRes.value;
    try {
      result.order = await getOrder(token, result.userId);
    } catch {
      // заказ не получили — просто не добавляем поле
    }
  }
  return result;
}
```

`catch` без `(error)` — допустимая запись, когда сама ошибка не нужна.

*Для обсуждения:* в этом решении `getOrder` ждёт и `getData`, хотя ему нужен только `userId`. Как запустить `getOrder` сразу после `getUser`, не дожидаясь `getData`?

</details>

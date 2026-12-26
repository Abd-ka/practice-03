[← Все задачи](../README.md) · Лёгкий уровень

# Задача 12. Таймаут для любого промиса ★

Напишите функцию `withTimeout(promise, ms)`, которая возвращает новый промис. Если исходный промис завершился быстрее `ms`, новый промис завершается так же. Если не успел — новый промис отклоняется с ошибкой `"Таймаут <ms> мс"`.

```js
function withTimeout(promise, ms) {
  // your code
}

const fast = delay(100).then(() => "успели");
console.log(await withTimeout(fast, 500));       // "успели"

try {
  await withTimeout(delay(1000), 200);
} catch (error) {
  console.log(error.message);                    // "Таймаут 200 мс"
}

// с настоящим запросом:
const user = await withTimeout(getJson("https://jsonplaceholder.typicode.com/users/1"), 3000);
```

`delay` — из задачи 1.

<details>
<summary>Подсказка</summary>

Создайте промис, который через `ms` отклоняется, и устройте гонку через `Promise.race` (урок 3, раздел 9).

</details>

<details>
<summary>Решение</summary>

```js
function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error(`Таймаут ${ms} мс`)), ms);
  });
  return Promise.race([promise, timeout]);
}
```

Обратите внимание: «проигравший» запрос не отменяется — он просто игнорируется. Для настоящей отмены `fetch` существует `AbortController`.

</details>

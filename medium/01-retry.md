[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 1. Повтор запроса при ошибке ★★

Напишите функцию `retry(fn, attempts, delayMs)`. Она вызывает асинхронную функцию `fn` и, если та завершилась ошибкой, повторяет вызов — всего не больше `attempts` попыток, с паузой `delayMs` между ними. Если попытка удалась, функция возвращает её результат. Если все попытки неудачны — выбрасывает ошибку последней попытки. Каждую неудачу выведите в консоль.

```js
async function retry(fn, attempts, delayMs = 0) {
  // your code
}

// Нестабильная функция: падает два раза, на третий — успех
let calls = 0;
async function unstable() {
  calls++;
  if (calls < 3) throw new Error("сбой сети");
  return "ок";
}

console.log(await retry(unstable, 5, 100));
// Попытка 1 не удалась: сбой сети
// Попытка 2 не удалась: сбой сети
// ок

try {
  await retry(() => getJson("https://jsonplaceholder.typicode.com/users/999"), 2, 100);
} catch (error) {
  console.log("Итог:", error.message);
}
// Попытка 1 не удалась: Ошибка 404: https://jsonplaceholder.typicode.com/users/999
// Попытка 2 не удалась: Ошибка 404: https://jsonplaceholder.typicode.com/users/999
// Итог: Ошибка 404: https://jsonplaceholder.typicode.com/users/999
```

Обратите внимание: `retry` принимает **функцию**, которая создаёт промис, а не сам промис. Почему повторить уже созданный промис нельзя?

*Это вариант классической задачи с собеседований: «сделать GET-запрос и при ошибке повторить его ещё 5 раз».*

<details>
<summary>Подсказка</summary>

Цикл `for` по номеру попытки, внутри — `try { return await fn(); } catch { ... }`. `return await` внутри `try` важен: без `await` ошибка не попадёт в этот `catch`.

</details>

<details>
<summary>Решение</summary>

```js
async function retry(fn, attempts, delayMs = 0) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      console.log(`Попытка ${i} не удалась: ${error.message}`);
      if (i < attempts) await delay(delayMs);
    }
  }
  throw lastError;
}
```

Промис завершается ровно один раз (урок 3, раздел 5). Отклонённый промис навсегда останется отклонённым, поэтому для новой попытки нужно заново вызвать функцию и создать новый промис.

*Для обсуждения:* повторять стоит не любую ошибку. Ошибку 404 повторять бессмысленно — пользователя не появится. Как изменить `retry`, чтобы повторять только сетевые ошибки и ответы 5xx?

</details>

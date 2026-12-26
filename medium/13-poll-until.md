[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 13. Опрос до готовности (polling) ★★

Многие серверы выполняют долгие операции (генерацию отчёта, обработку видео) в фоне: вы запускаете задачу и потом периодически спрашиваете её статус. Напишите `pollUntil(fn, isDone, intervalMs, maxAttempts)`. Она вызывает асинхронную `fn` раз в `intervalMs`, пока `isDone(результат)` не вернёт `true`. Тогда функция возвращает результат. Если за `maxAttempts` попыток готовности не дождались — выбрасывает ошибку.

```js
async function pollUntil(fn, isDone, intervalMs, maxAttempts) {
  // your code
}

// Имитация сервера: на третий вызов отчёт готов
let calls = 0;
async function getReportStatus() {
  calls++;
  return { status: calls < 3 ? "processing" : "done" };
}

const report = await pollUntil(getReportStatus, (r) => r.status === "done", 1000, 5);
console.log(report, calls);   // { status: "done" } 3

try {
  await pollUntil(async () => ({ status: "processing" }), (r) => r.status === "done", 100, 3);
} catch (error) {
  console.log(error.message);  // "Не дождались за 3 попыток"
}
```

<details>
<summary>Подсказка</summary>

По устройству задача похожа на `retry` из задачи 1, но повторяем не после ошибки, а пока результат «не готов».

</details>

<details>
<summary>Решение</summary>

```js
async function pollUntil(fn, isDone, intervalMs, maxAttempts) {
  for (let i = 1; i <= maxAttempts; i++) {
    const value = await fn();
    if (isDone(value)) return value;
    if (i < maxAttempts) await delay(intervalMs);
  }
  throw new Error(`Не дождались за ${maxAttempts} попыток`);
}
```

`isDone` — колбэк-предикат, как у `filter` и `find`. Благодаря ему `pollUntil` не знает ничего о формате ответа и подходит для любого сервера.

</details>

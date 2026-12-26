[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 6. Отчёт о загрузке ★★

Нужно загрузить пользователей JSONPlaceholder по списку id, часть из которых не существует. Если хотя бы один id не найден, `Promise.all` упадёт целиком и мы потеряем всех. Напишите `loadUsersReport(ids)`, которая загружает всех параллельно и возвращает отчёт: имена загруженных и id тех, кого загрузить не удалось.

```js
async function loadUsersReport(ids) {
  // your code
}

console.log(await loadUsersReport([1, 2, 999, 3, 1000]));
// {
//   loaded: ["Leanne Graham", "Ervin Howell", "Clementine Bauch"],
//   failed: [999, 1000],
// }
```

<details>
<summary>Подсказка</summary>

`Promise.allSettled` никогда не отклоняется и возвращает отчёты `{ status: "fulfilled", value }` или `{ status: "rejected", reason }` в том же порядке, что и id (урок 3, раздел 9).

</details>

<details>
<summary>Решение</summary>

```js
async function loadUsersReport(ids) {
  const results = await Promise.allSettled(
    ids.map((id) => getJson(`https://jsonplaceholder.typicode.com/users/${id}`)),
  );

  const report = { loaded: [], failed: [] };
  results.forEach((result, i) => {
    if (result.status === "fulfilled") report.loaded.push(result.value.name);
    else report.failed.push(ids[i]);
  });
  return report;
}
```

Здесь `forEach` уместен: колбэк синхронный, всё асинхронное уже дождались через `await Promise.allSettled`.

</details>

[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 8. Поиск, который не падает ★★

Rick and Morty API умеет фильтровать персонажей: `https://rickandmortyapi.com/api/character/?name=morty&status=dead`. Но если ничего не найдено, сервер отвечает **кодом 404** и `{ error: "There is nothing here" }`. Для поиска это не ошибка, а нормальный результат «ничего не нашлось».

Напишите `searchCharacters(name, status)`, которая возвращает массив имён найденных персонажей (только первую страницу), пустой массив при 404 и выбрасывает ошибку при любых других неуспешных кодах. Параметр `status` необязательный.

```js
async function searchCharacters(name, status) {
  // your code
}

const dead = await searchCharacters("morty", "dead");
console.log(dead.slice(0, 3));    // ["Big Morty", "Body Guard Morty", "Campaign Manager Morty"]
console.log(await searchCharacters("zzzz"));  // []
```

<details>
<summary>Подсказка</summary>

Здесь `getJson` не подходит: она превращает любой 404 в ошибку. Используйте `fetch` напрямую и проверьте `response.status === 404` до проверки `response.ok`. Для сборки адреса с параметрами удобен встроенный `URLSearchParams`: он сам экранирует пробелы и спецсимволы.

</details>

<details>
<summary>Решение</summary>

```js
async function searchCharacters(name, status) {
  const params = new URLSearchParams({ name });
  if (status) params.set("status", status);

  const response = await fetch(`https://rickandmortyapi.com/api/character/?${params}`);
  if (response.status === 404) return [];
  if (!response.ok) throw new Error(`Ошибка ${response.status}`);

  const data = await response.json();
  return data.results.map((c) => c.name);
}
```

Один и тот же HTTP-код в разных местах означает разное. «Пользователь не найден» — ошибка, «по запросу ничего нет» — нормальный пустой результат. Решать это должен код, который знает смысл запроса.

</details>

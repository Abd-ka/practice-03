[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 4. Загрузка пачками ★★

Загружать сотни объектов строго по одному — медленно. Загружать все разом — риск получить `429 Too Many Requests` от API (мы проверили: Rick and Morty API отвечает так при слишком частых запросах). Компромисс — загружать **пачками**: внутри пачки параллельно, а пачки — по очереди, с паузой между ними.

Напишите `loadInBatches(ids, size, pauseMs)`, которая загружает персонажей Rick and Morty пачками по `size` штук с паузой `pauseMs` между пачками и возвращает их всех одним массивом в исходном порядке.

```js
async function loadInBatches(ids, size, pauseMs) {
  // your code
}

const characters = await loadInBatches([1, 2, 3, 4, 5, 6, 7], 3, 500);
// Загружаю пачку: 1, 2, 3
// Загружаю пачку: 4, 5, 6
// Загружаю пачку: 7
console.log(characters.map((c) => c.name));
// ["Rick Sanchez", "Morty Smith", "Summer Smith", "Beth Smith",
//  "Jerry Smith", "Abadango Cluster Princess", "Abradolf Lincler"]
```

<details>
<summary>Подсказка</summary>

Внешний цикл `for` с шагом `size`. Пачку вырезает `ids.slice(i, i + size)` (урок 2). Внутри пачки — `Promise.all`, после пачки — `await delay(pauseMs)`, кроме последней.

</details>

<details>
<summary>Решение</summary>

```js
async function loadInBatches(ids, size, pauseMs) {
  const result = [];
  for (let i = 0; i < ids.length; i += size) {
    const batch = ids.slice(i, i + size);
    console.log("Загружаю пачку:", batch.join(", "));
    const items = await Promise.all(
      batch.map((id) => getJson(`https://rickandmortyapi.com/api/character/${id}`)),
    );
    result.push(...items);
    if (i + size < ids.length) await delay(pauseMs);
  }
  return result;
}
```

Здесь сочетаются оба приёма урока: `await` в цикле `for` даёт последовательность пачек, `Promise.all` — параллельность внутри пачки.

</details>

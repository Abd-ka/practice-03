[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 12. Самые населённые локации ★★

У каждой локации Rick and Morty (`https://rickandmortyapi.com/api/location`) есть название (`name`), измерение (`dimension`) и массив ссылок на жителей (`residents`). Напишите `topLocations(n)`. Она берёт **первую страницу** локаций и возвращает `n` самых населённых в виде строк `"<название> — <число жителей>"`, по убыванию.

```js
async function topLocations(n) {
  // your code
}

console.log(await topLocations(5));
// [
//   "Earth (Replacement Dimension) — 230",
//   "Citadel of Ricks — 101",
//   "Interdimensional Cable — 62",
//   "Earth (C-137) — 27",
//   "Anatomy Park — 11",
// ]
```

*Дополнительно:* используя `getAllPages` из задачи 3, найдите топ-5 по **всем** 126 локациям и сгруппируйте все локации по измерению (`dimension`): `{ "Dimension C-137": 7, unknown: ..., ... }`.

<details>
<summary>Подсказка</summary>

После `await` — чистая работа с массивами из урока 2: `toSorted` с функцией сравнения по `residents.length`, `slice(0, n)`, `map` в строку. Для группировки — `reduce` с объектом-аккумулятором.

</details>

<details>
<summary>Решение</summary>

```js
async function topLocations(n) {
  const { results } = await getJson("https://rickandmortyapi.com/api/location");
  return results
    .toSorted((a, b) => b.residents.length - a.residents.length)
    .slice(0, n)
    .map((location) => `${location.name} — ${location.residents.length}`);
}

// Дополнительно: группировка по измерению
const all = await getAllPages("https://rickandmortyapi.com/api/location");
const byDimension = all.reduce((acc, location) => {
  acc[location.dimension] = (acc[location.dimension] ?? 0) + 1;
  return acc;
}, {});
```

</details>

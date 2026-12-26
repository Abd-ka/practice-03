[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 11. Очередь с прогрессом ★★

Иногда запросы нужно выполнять строго по одному, например когда сервер не разрешает параллельные операции. Напишите `processSequentially(items, fn)`. Она вызывает асинхронную `fn` для каждого элемента **по очереди**, после каждого шага выводит прогресс и возвращает массив результатов.

```js
async function processSequentially(items, fn) {
  // your code
}

const names = await processSequentially([1, 2, 3], (id) =>
  getJson(`https://rickandmortyapi.com/api/character/${id}`).then((c) => c.name),
);
// Готово 1 из 3
// Готово 2 из 3
// Готово 3 из 3
console.log(names);   // ["Rick Sanchez", "Morty Smith", "Summer Smith"]
```

*Дополнительно:*

1. Сделайте так, чтобы ошибка одного элемента не останавливала всю очередь: результатом для него будет `null`, а в консоль выводится сообщение.
2. Можно ли решить эту задачу через `reduce` и цепочку промисов, без `async`/`await`?

<details>
<summary>Подсказка</summary>

`for...of` по `items.entries()` даёт сразу индекс и элемент: `for (const [i, item] of items.entries())`.

</details>

<details>
<summary>Решение</summary>

```js
async function processSequentially(items, fn) {
  const results = [];
  for (const [i, item] of items.entries()) {
    results.push(await fn(item));
    console.log(`Готово ${i + 1} из ${items.length}`);
  }
  return results;
}

// Дополнительно 1: внутри цикла
//   try { results.push(await fn(item)); }
//   catch (error) { console.log(`Ошибка на ${item}: ${error.message}`); results.push(null); }

// Дополнительно 2: «классический» вариант до async/await
function processWithReduce(items, fn) {
  return items.reduce(
    (chain, item) => chain.then((results) => fn(item).then((r) => [...results, r])),
    Promise.resolve([]),
  );
}
```

</details>

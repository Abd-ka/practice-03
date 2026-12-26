[← Все задачи](../README.md) · Лёгкий уровень

# Задача 11. Несколько персонажей параллельно ★

Напишите функцию `getCharacterNames(ids)`, которая по массиву id загружает персонажей Rick and Morty **параллельно** и возвращает массив их имён в том же порядке, что и id. Используйте `getJson` из задачи 6 и `Promise.all`.

```js
async function getCharacterNames(ids) {
  // your code
}

console.log(await getCharacterNames([1, 2, 3, 4, 5]));
// ["Rick Sanchez", "Morty Smith", "Summer Smith", "Beth Smith", "Jerry Smith"]
```

*Дополнительно:* измерьте время через `Date.now()` и сравните с последовательной загрузкой в цикле `for...of`. Затем найдите в [документации API](https://rickandmortyapi.com/documentation/#get-multiple-characters) способ получить нескольких персонажей **одним** запросом.

<details>
<summary>Подсказка</summary>

`ids.map(...)` превращает массив id в массив промисов, а `Promise.all` ждёт их все (урок 3, раздел 9).

</details>

<details>
<summary>Решение</summary>

```js
async function getCharacterNames(ids) {
  const characters = await Promise.all(
    ids.map((id) => getJson(`https://rickandmortyapi.com/api/character/${id}`)),
  );
  return characters.map((c) => c.name);
}

// Одним запросом: id через запятую — сервер вернёт массив
// getJson(`https://rickandmortyapi.com/api/character/${ids.join(",")}`)
```

`Promise.all` возвращает результаты в порядке переданных промисов, даже если ответы пришли в другом порядке.

</details>

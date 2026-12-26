[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 10. Поиск по мере ввода: debounce ★★

Пользователь вводит в поле поиска «rick», и на каждую букву срабатывает событие. Отправлять запрос на каждую букву (`r`, `ri`, `ric`, `rick`) — расточительно. Нужно отправить один запрос, когда пользователь **перестал печатать** на `ms` миллисекунд.

Напишите `debounce(fn, ms)`. Она возвращает новую функцию, которая откладывает вызов `fn` на `ms` миллисекунд, а каждый новый вызов в течение этого времени отменяет предыдущий и запускает отсчёт заново.

```js
function debounce(fn, ms) {
  // your code
}

const search = debounce(async (query) => {
  console.log("Ищем:", query);
  console.log(await searchCharacters(query));   // из задачи 8
}, 300);

// Имитация ввода: буква каждые 100 мс
for (const query of ["r", "ri", "ric", "rick"]) {
  search(query);
  await delay(100);
}
// Через 300 мс после последней буквы — один запрос:
// Ищем: rick
```

<details>
<summary>Подсказка</summary>

Сохраните id таймера в переменной внутри `debounce` (замыкание). При каждом вызове: `clearTimeout(timerId)`, затем новый `setTimeout`. `setTimeout` возвращает id, по которому таймер можно отменить.

</details>

<details>
<summary>Решение</summary>

```js
function debounce(fn, ms) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), ms);
  };
}
```

Вызовы `r`, `ri`, `ric` отменяются следующими, и срабатывает только последний — `rick`.

*Для обсуждения:* debounce не защищает от «гонки ответов». Если пользователь ввёл `rick`, подождал, а потом ввёл `morty`, ответ на `rick` может прийти позже и перезаписать результаты. Как это предотвратить?

</details>

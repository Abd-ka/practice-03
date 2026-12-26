[← Все задачи](../README.md) · Лёгкий уровень

# Задача 1. Сообщения с паузой ★

Напишите функцию `delay(ms)`, которая возвращает промис, выполняющийся через `ms` миллисекунд. С её помощью напишите `printWithDelay(messages, ms)`: она выводит сообщения из массива по одному с паузой `ms` между ними и возвращает промис, который выполняется после последнего сообщения.

```js
function delay(ms) {
  // your code
}

async function printWithDelay(messages, ms) {
  // your code
}

await printWithDelay(["Раз", "Два", "Три"], 1000);
console.log("Готово");
// (1 с) Раз → (1 с) Два → (1 с) Три → Готово
```

<details>
<summary>Подсказка</summary>

`delay` — обёртка над `setTimeout` через `new Promise` (урок 3, раздел 5). Для вывода по очереди нужен цикл `for...of` с `await` внутри: `forEach` ждать не умеет (раздел 8).

</details>

<details>
<summary>Решение</summary>

```js
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function printWithDelay(messages, ms) {
  for (const message of messages) {
    await delay(ms);
    console.log(message);
  }
}
```

Если заменить `for...of` на `messages.forEach(async (m) => { await delay(ms); console.log(m); })`, все три сообщения появятся одновременно через одну секунду, а «Готово» — сразу, раньше них.

</details>

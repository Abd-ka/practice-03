[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 3. Все страницы ★★

Rick and Morty API отдаёт списки **постранично**, по 20 элементов:

```js
const page = await getJson("https://rickandmortyapi.com/api/character");
// {
//   info: { count: 826, pages: 42, next: "https://rickandmortyapi.com/api/character?page=2", prev: null },
//   results: [ ...20 персонажей ]
// }
```

На последней странице `info.next` равен `null`. Напишите функцию `getAllPages(url)`, которая проходит по всем страницам, начиная с `url`, и возвращает один общий массив `results`.

```js
async function getAllPages(url) {
  // your code
}

const aliens = await getAllPages("https://rickandmortyapi.com/api/character/?species=Alien");
console.log(aliens.length);      // 205 (11 страниц)

const locations = await getAllPages("https://rickandmortyapi.com/api/location");
console.log(locations.length);   // 126 (7 страниц)
```

**Не запускайте её на всех персонажах (42 страницы) в цикле много раз подряд.** API ограничивает частоту запросов: при слишком частых запросах сервер отвечает кодом `429 Too Many Requests`.

*Дополнительно:* что быстрее — идти по `next` последовательно или, узнав из первой страницы `info.pages`, запросить остальные страницы параллельно? Чем рискует параллельный вариант?

<details>
<summary>Подсказка</summary>

Цикл `while (next)`: загрузить страницу, добавить `results` в общий массив (`push(...page.results)`), перейти к `page.info.next`. Каждая следующая страница известна только из предыдущей, поэтому здесь `await` в цикле — правильное решение.

</details>

<details>
<summary>Решение</summary>

```js
async function getAllPages(url) {
  const all = [];
  let next = url;
  while (next) {
    const page = await getJson(next);
    all.push(...page.results);
    next = page.info.next;
  }
  return all;
}
```

Параллельный вариант быстрее, но отправляет много запросов одновременно. Для 42 страниц это легко упирается в лимит API и даёт `429`. Компромисс — следующая задача.

</details>

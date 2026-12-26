[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 9. Кэш запросов ★★

Разные части страницы часто запрашивают одни и те же данные одновременно. Напишите `createCachedFetcher()`. Она возвращает объект с методом `get(url)`, который работает как `getJson`, но:

- повторный запрос того же `url` не идёт в сеть, а возвращает сохранённый результат;
- если два вызова `get` с одним `url` пришли **одновременно**, запрос в сеть всё равно один;
- если запрос упал, он не кэшируется — следующий вызов попробует снова.

Добавьте свойство `requestCount` — сколько запросов реально ушло в сеть.

```js
function createCachedFetcher() {
  // your code
}

const api = createCachedFetcher();
const [a, b] = await Promise.all([
  api.get("https://rickandmortyapi.com/api/character/1"),
  api.get("https://rickandmortyapi.com/api/character/1"),
]);
await api.get("https://rickandmortyapi.com/api/character/2");

console.log(a === b);           // true — это один и тот же объект
console.log(api.requestCount);  // 2
```

<details>
<summary>Подсказка</summary>

Храните в кэше не данные, а **промис**: тогда второй одновременный вызов получит тот же промис, ещё не завершённый. Кэш — объект внутри `createCachedFetcher`, то есть замыкание (как счётчик в практике к урокам 1–2). Чтобы не кэшировать ошибки, в `catch` удалите запись из кэша и пробросьте ошибку дальше.

</details>

<details>
<summary>Решение</summary>

```js
function createCachedFetcher() {
  const cache = {};
  let requests = 0;

  return {
    get(url) {
      if (!cache[url]) {
        requests += 1;
        cache[url] = getJson(url).catch((error) => {
          delete cache[url];
          throw error;
        });
      }
      return cache[url];
    },
    get requestCount() {
      return requests;
    },
  };
}
```

Если кэшировать данные (`cache[url] = await getJson(url)`), два одновременных вызова не увидят друг друга и отправят два запроса. Кэширование промиса решает эту проблему.

`get requestCount()` — геттер: свойство, значение которого вычисляется при чтении.

</details>

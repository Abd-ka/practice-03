[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 5. Актёрский состав эпизода ★★

Эпизод Rick and Morty можно найти по коду: `https://rickandmortyapi.com/api/episode/?episode=S01E01`. Ответ постраничный (`{ info, results }`), а у эпизода есть поле `characters` — массив **ссылок** на персонажей:

```js
// "characters": [
//   "https://rickandmortyapi.com/api/character/1",
//   "https://rickandmortyapi.com/api/character/2",
//   ...
// ]
```

Напишите `getEpisodeCast(code)`, которая возвращает название эпизода и имена всех персонажей в нём.

```js
async function getEpisodeCast(code) {
  // your code
}

const { title, cast } = await getEpisodeCast("S01E01");
console.log(title);        // "Pilot"
console.log(cast.length);  // 19
console.log(cast.slice(0, 4)); // ["Rick Sanchez", "Morty Smith", "Bepisian", "Beth Smith"]
```

Постарайтесь загрузить всех персонажей **одним** запросом, а не девятнадцатью.

<details>
<summary>Подсказка</summary>

Id персонажа — последняя часть ссылки: `url.split("/").at(-1)`. API умеет отдавать несколько персонажей сразу: `/character/1,2,3` возвращает массив.

</details>

<details>
<summary>Решение</summary>

```js
async function getEpisodeCast(code) {
  const { results } = await getJson(`https://rickandmortyapi.com/api/episode/?episode=${code}`);
  const episode = results[0];
  const ids = episode.characters.map((url) => url.split("/").at(-1));
  const characters = await getJson(`https://rickandmortyapi.com/api/character/${ids.join(",")}`);
  return { title: episode.name, cast: characters.map((c) => c.name) };
}
```

Два запроса вместо двадцати. Если знать возможности API, часть задач «параллельной загрузки» решается одним запросом.

*Осторожно:* если в эпизоде ровно один персонаж, `/character/5` вернёт не массив, а один объект. Как сделать функцию устойчивой к этому?

</details>

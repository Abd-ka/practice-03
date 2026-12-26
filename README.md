# Практика по уроку 3: асинхронность

25 задач на JavaScript без типизации (продолжение с типами — [практика на TypeScript](../practice-03-ts/README.md)): 12 лёгких и 13 среднего уровня. Каждая задача лежит в отдельном файле. В нём условие, шаблон функции, пример вызова с настоящим выводом, подсказка и решение под спойлерами.

## Открытые API

Оба API бесплатные и работают **без регистрации и токена**: запросы можно отправлять прямо из консоли браузера или из Node.js 18+ (там `fetch` встроен).

| API | Базовый адрес | Что есть |
|---|---|---|
| [JSONPlaceholder](https://jsonplaceholder.typicode.com) | `https://jsonplaceholder.typicode.com` | `/users`, `/posts`, `/comments`, `/todos`, фильтры вида `?userId=1` |
| [The Rick and Morty API](https://rickandmortyapi.com/documentation) | `https://rickandmortyapi.com/api` | `/character`, `/episode`, `/location`, фильтры `?name=rick&status=alive`, несколько по id: `/character/1,2,3` |

Важные особенности, которые встретятся в задачах:

- Несуществующий объект в обоих API возвращает код **404**, а `fetch` при этом **не** отклоняется (урок 3, раздел 10).
- Списки Rick and Morty постраничные, по 20 элементов: `{ info: { count, pages, next, prev }, results }`.
- Rick and Morty API ограничивает частоту запросов. При слишком частых запросах сервер отвечает **429 Too Many Requests**. Не запускайте загрузку десятков страниц в цикле много раз подряд.

Чтобы запустить решение в Node.js с `await` на верхнем уровне, сохраните файл с расширением `.mjs`, например `node task.mjs`.

## Лёгкий уровень ★

| № | Задача | Темы урока |
|---|---|---|
| 1 | [Сообщения с паузой](easy/01-print-with-delay.md) | `new Promise`, `delay`, `for...of` + `await` |
| 2 | [Порядок вывода](easy/02-output-order.md) | Event Loop, микро- и макрозадачи |
| 3 | [Промисификация колбэка](easy/03-promisify-callback.md) | error-first колбэки, `resolve`/`reject` |
| 4 | [Индикатор загрузки](easy/04-loader-finally.md) | `then`, `catch`, `finally` |
| 5 | [Первый запрос](easy/05-first-fetch.md) | `fetch`, `response.json()` |
| 6 | [Надёжная обёртка `getJson`](easy/06-get-json.md) | `response.ok`, ошибки HTTP |
| 7 | [Карточка персонажа](easy/07-describe-character.md) | Rick and Morty API, деструктуризация |
| 8 | [Невыполненные задачи](easy/08-count-open-todos.md) | `fetch` + `filter` |
| 9 | [Найдите и исправьте баги](easy/09-fix-bugs.md) | забытый `await`/`return`, `forEach` |
| 10 | [Из цепочки `then` — в `async`/`await`](easy/10-then-to-await.md) | `async`/`await`, `try/catch` |
| 11 | [Несколько персонажей параллельно](easy/11-promise-all-names.md) | `Promise.all` |
| 12 | [Таймаут для любого промиса](easy/12-with-timeout.md) | `Promise.race` |

## Средний уровень ★★

| № | Задача | Темы урока |
|---|---|---|
| 1 | [Повтор запроса при ошибке](medium/01-retry.md) | `retry`, `try/catch` в цикле |
| 2 | [Максимум данных](medium/02-fetch-max-data.md) | зависимости запросов, `allSettled` |
| 3 | [Все страницы](medium/03-all-pages.md) | пагинация, `while` + `await` |
| 4 | [Загрузка пачками](medium/04-batches.md) | `Promise.all` в цикле, лимит 429 |
| 5 | [Актёрский состав эпизода](medium/05-episode-cast.md) | связанные запросы, мульти-запрос по id |
| 6 | [Отчёт о загрузке](medium/06-settled-report.md) | `Promise.allSettled` |
| 7 | [Статистика автора](medium/07-user-stats.md) | два этапа параллельной загрузки, `reduce` |
| 8 | [Поиск, который не падает](medium/08-search-404.md) | 404 как нормальный результат, `URLSearchParams` |
| 9 | [Кэш запросов](medium/09-cached-fetcher.md) | замыкание, кэширование промисов |
| 10 | [Поиск по мере ввода: debounce](medium/10-debounce-search.md) | `setTimeout`/`clearTimeout`, замыкание |
| 11 | [Очередь с прогрессом](medium/11-sequential-progress.md) | последовательная обработка, `reduce` по промисам |
| 12 | [Самые населённые локации](medium/12-top-locations.md) | `fetch` + сортировка и группировка |
| 13 | [Опрос до готовности (polling)](medium/13-poll-until.md) | повтор по условию, колбэк-предикат |

Многие задачи используют функции из предыдущих: `delay` (лёгкая 1) и `getJson` (лёгкая 6). Удобно держать их в одном файле и дописывать решения ниже.

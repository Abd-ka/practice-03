[← Все задачи](../README.md) · Средний уровень

*Здесь и дальше `getJson` — из [лёгкой задачи 6](../easy/06-get-json.md), `delay` — из [лёгкой задачи 1](../easy/01-print-with-delay.md).*

# Задача 7. Статистика автора ★★

Напишите `getUserStats(userId)` для JSONPlaceholder. Она возвращает имя пользователя, количество его постов и **общее** количество комментариев ко всем его постам.

- пользователь: `/users/<id>`
- посты: `/posts?userId=<id>`
- комментарии к посту: `/comments?postId=<id>`

```js
async function getUserStats(userId) {
  // your code
}

console.log(await getUserStats(1));
// { name: "Leanne Graham", posts: 10, comments: 50 }
```

Требование к скорости: пользователь и посты загружаются параллельно, а комментарии ко всем постам — тоже параллельно. Замерьте время через `Date.now()`; у нас получилось около 0,5 секунды.

<details>
<summary>Подсказка</summary>

Два этапа. Первый: `Promise.all` для пользователя и постов. Второй: `Promise.all` по `posts.map(...)` для комментариев. Затем `reduce` по длинам массивов комментариев.

</details>

<details>
<summary>Решение</summary>

```js
const JP = "https://jsonplaceholder.typicode.com";

async function getUserStats(userId) {
  const [user, posts] = await Promise.all([
    getJson(`${JP}/users/${userId}`),
    getJson(`${JP}/posts?userId=${userId}`),
  ]);

  const commentLists = await Promise.all(
    posts.map((post) => getJson(`${JP}/comments?postId=${post.id}`)),
  );
  const comments = commentLists.reduce((sum, list) => sum + list.length, 0);

  return { name: user.name, posts: posts.length, comments };
}
```

Последовательная версия сделала бы 12 запросов друг за другом. Здесь только два «этапа ожидания»: комментариям нужны id постов, поэтому второй этап обязан ждать первый.

</details>

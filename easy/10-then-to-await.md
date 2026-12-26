[← Все задачи](../README.md) · Лёгкий уровень

# Задача 10. Из цепочки `then` — в `async`/`await` ★

Перепишите функцию на `async`/`await`, сохранив поведение. Она загружает пользователя, затем его посты, затем комментарии к первому посту и возвращает количество комментариев. При любой ошибке функция должна выводить сообщение в консоль и возвращать `0`.

```js
const JP = "https://jsonplaceholder.typicode.com";

function countFirstPostComments(userId) {
  return getJson(`${JP}/users/${userId}`)
    .then((user) => getJson(`${JP}/posts?userId=${user.id}`))
    .then((posts) => getJson(`${JP}/comments?postId=${posts[0].id}`))
    .then((comments) => comments.length)
    .catch((error) => {
      console.error("Не удалось:", error.message);
      return 0;
    });
}

console.log(await countFirstPostComments(1));    // 5
console.log(await countFirstPostComments(999));  // "Не удалось: Ошибка 404: ..." и 0
```

<details>
<summary>Подсказка</summary>

Каждый `then` превращается в строку `const x = await ...`, а `catch` — в блок `try/catch` (урок 3, раздел 8).

</details>

<details>
<summary>Решение</summary>

```js
async function countFirstPostComments(userId) {
  try {
    const user = await getJson(`${JP}/users/${userId}`);
    const posts = await getJson(`${JP}/posts?userId=${user.id}`);
    const comments = await getJson(`${JP}/comments?postId=${posts[0].id}`);
    return comments.length;
  } catch (error) {
    console.error("Не удалось:", error.message);
    return 0;
  }
}
```

Здесь шаги действительно зависят друг от друга: для постов нужен пользователь, для комментариев — посты. Поэтому последовательные `await` — правильный выбор, а не потеря скорости.

</details>

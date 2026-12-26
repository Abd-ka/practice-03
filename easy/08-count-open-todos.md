[← Все задачи](../README.md) · Лёгкий уровень

# Задача 8. Невыполненные задачи ★

Список задач пользователя JSONPlaceholder доступен по адресу `https://jsonplaceholder.typicode.com/todos?userId=<id>`. У каждой задачи есть поле `completed` (`true`/`false`).

Напишите функцию `countOpenTodos(userId)`, которая возвращает количество невыполненных задач пользователя.

```js
async function countOpenTodos(userId) {
  // your code
}

console.log(await countOpenTodos(1));  // 9
```

*Дополнительно:* напишите `getOpenTodoTitles(userId)`, которая возвращает массив заголовков (`title`) невыполненных задач.

<details>
<summary>Подсказка</summary>

Загрузка — `getJson` из задачи 6, а дальше обычный `filter` из урока 2: асинхронность заканчивается на `await`.

</details>

<details>
<summary>Решение</summary>

```js
async function countOpenTodos(userId) {
  const todos = await getJson(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`);
  return todos.filter((todo) => !todo.completed).length;
}

async function getOpenTodoTitles(userId) {
  const todos = await getJson(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`);
  return todos.filter((todo) => !todo.completed).map((todo) => todo.title);
}
```

</details>

[← Все задачи](../README.md) · Лёгкий уровень

# Задача 5. Первый запрос ★

**API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com) — бесплатный тестовый API, без регистрации и токена.

Напишите функцию `getUserName(id)`, которая загружает пользователя с адреса `https://jsonplaceholder.typicode.com/users/<id>` и возвращает его имя (поле `name`).

```js
async function getUserName(id) {
  // your code
}

console.log(await getUserName(1));   // "Leanne Graham"
console.log(await getUserName(2));   // "Ervin Howell"
```

*Дополнительно:* что вернёт ваша функция для `id = 999`? Почему не возникает ошибка?

<details>
<summary>Подсказка</summary>

Нужны два `await`: первый ждёт ответ (`fetch`), второй — тело ответа (`response.json()`) (урок 3, раздел 10).

</details>

<details>
<summary>Решение</summary>

```js
async function getUserName(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user = await response.json();
  return user.name;
}
```

Для `id = 999` сервер отвечает кодом 404 и пустым объектом `{}`. `fetch` при этом не отклоняется, поэтому функция вернёт `undefined` — свойства `name` у пустого объекта нет. Как это исправить, разбираем в следующей задаче.

</details>

[← Все задачи](../README.md) · Лёгкий уровень

# Задача 4. Индикатор загрузки ★

Функция `randomFail()` через 300 мс с вероятностью 50% выполняется со строкой `"Данные получены"`, а иначе отклоняется с ошибкой `"Сервер не ответил"`. Напишите её, а затем функцию `load()` на цепочке `then`/`catch`/`finally` (без `async`/`await`), которая выводит:

- `"Загрузка..."` в начале;
- `"Успех: <результат>"` или `"Ошибка: <сообщение>"`;
- `"Загрузка завершена"` в конце — в любом случае.

```js
function randomFail() {
  // your code
}

function load() {
  // your code
}

load();
// Загрузка...
// Успех: Данные получены   (или: Ошибка: Сервер не ответил)
// Загрузка завершена
```

Запустите `load()` несколько раз и убедитесь, что последняя строка выводится всегда.

<details>
<summary>Подсказка</summary>

`Math.random() < 0.5` даёт случайный `true`/`false`. «В любом случае» — работа для `finally` (урок 3, раздел 6). Верните цепочку из `load()`, чтобы снаружи можно было дождаться её окончания.

</details>

<details>
<summary>Решение</summary>

```js
function randomFail() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) resolve("Данные получены");
      else reject(new Error("Сервер не ответил"));
    }, 300);
  });
}

function load() {
  console.log("Загрузка...");
  return randomFail()
    .then((result) => console.log("Успех:", result))
    .catch((error) => console.log("Ошибка:", error.message))
    .finally(() => console.log("Загрузка завершена"));
}
```

В реальном интерфейсе в `finally` прячут спиннер и разблокируют кнопку. Без `finally` эту строку пришлось бы дублировать в `then` и в `catch`.

</details>

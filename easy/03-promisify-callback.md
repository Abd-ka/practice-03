[← Все задачи](../README.md) · Лёгкий уровень

# Задача 3. Промисификация колбэка ★

Дана «старая» функция `getWeather` в стиле error-first: первым аргументом колбэк получает ошибку или `null`, вторым — данные. Напишите `getWeatherAsync(city)`, которая возвращает промис: он выполняется с данными или отклоняется с ошибкой.

```js
function getWeather(city, callback) {
  setTimeout(() => {
    if (!city) callback(new Error("Город не указан"), null);
    else callback(null, { city, temp: 12 });
  }, 300);
}

function getWeatherAsync(city) {
  // your code
}

const weather = await getWeatherAsync("Москва");
console.log(weather);              // { city: "Москва", temp: 12 }

try {
  await getWeatherAsync("");
} catch (error) {
  console.log(error.message);      // "Город не указан"
}
```

<details>
<summary>Подсказка</summary>

Внутри `new Promise((resolve, reject) => ...)` вызовите `getWeather` и в колбэке решите, что звать: `reject(error)` или `resolve(data)` (урок 3, раздел 5).

</details>

<details>
<summary>Решение</summary>

```js
function getWeatherAsync(city) {
  return new Promise((resolve, reject) => {
    getWeather(city, (error, data) => {
      if (error) reject(error);
      else resolve(data);
    });
  });
}
```

Это и есть промисификация. В Node.js для функций в стиле error-first есть готовая утилита `util.promisify`, которая делает ровно это.

</details>

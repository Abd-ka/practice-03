[← Все задачи](../README.md) · Лёгкий уровень

# Задача 7. Карточка персонажа ★

**API:** [The Rick and Morty API](https://rickandmortyapi.com/documentation) — бесплатный, без регистрации и токена. Персонаж по id: `https://rickandmortyapi.com/api/character/<id>`.

Напишите функцию `describeCharacter(id)`, которая возвращает строку вида `"<имя> — <вид>, <статус>"` (поля `name`, `species`, `status`). Используйте `getJson` из задачи 6.

```js
async function describeCharacter(id) {
  // your code
}

console.log(await describeCharacter(1));  // "Rick Sanchez — Human, Alive"
console.log(await describeCharacter(2));  // "Morty Smith — Human, Alive"
```

*Дополнительно:* добавьте в строку название места, где персонаж находится сейчас (поле `location.name`), и количество эпизодов, в которых он появлялся (длина массива `episode`).

<details>
<summary>Подсказка</summary>

Откройте адрес `https://rickandmortyapi.com/api/character/1` прямо в браузере — вы увидите, какие поля есть у персонажа.

</details>

<details>
<summary>Решение</summary>

```js
async function describeCharacter(id) {
  const c = await getJson(`https://rickandmortyapi.com/api/character/${id}`);
  return `${c.name} — ${c.species}, ${c.status}`;
}

// Дополнительно:
// `${c.name} — ${c.location.name}, эпизодов: ${c.episode.length}`
// "Rick Sanchez — Citadel of Ricks, эпизодов: 51"
```

Можно использовать деструктуризацию из урока 2: `const { name, species, status } = await getJson(...)`.

</details>

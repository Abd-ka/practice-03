import { getJson } from "./06-get-json.mjs";

const JP = "https://jsonplaceholder.typicode.com";
const RM = "https://rickandmortyapi.com/api";

// 1. Return post titles
async function getPostTitles(userId) {
    const response = await fetch(`${JP}/posts?userId=${userId}`);
    const posts = await response.json();

    return posts.map((p) => p.title);
}

// 2. Print user email
function getUserEmail(id) {
    return fetch(`${JP}/users/${id}`)
        .then((r) => r.json())
        .then((user) => console.log(user.email));
}

// 3. Print characters sequentially
async function printCharacters(ids) {
    for (const id of ids) {
        const c = await getJson(`${RM}/character/${id}`);
        console.log(c.name);
    }

    console.log("Все персонажи выведены");
}

// Tests
console.log(await getPostTitles(1));

await getUserEmail(1);

await printCharacters([1, 2, 3]);
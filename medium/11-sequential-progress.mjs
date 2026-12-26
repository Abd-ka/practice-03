import { getJson } from "../easy/06-get-json.mjs";

async function processSequentially(items, fn) {
    const results = [];

    for (const [i, item] of items.entries()) {
        const result = await fn(item);

        results.push(result);

        console.log(`Готово ${i + 1} из ${items.length}`);
    }

    return results;
}

// Test
const names = await processSequentially(
    [1, 2, 3],
    (id) =>
        getJson(
            `https://rickandmortyapi.com/api/character/${id}`
        ).then((c) => c.name)
);

console.log(names);
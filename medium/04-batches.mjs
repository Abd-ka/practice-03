import { getJson } from "../easy/06-get-json.mjs";
import { delay } from "../easy/01-print-with-delay.mjs";

async function loadInBatches(ids, size, pauseMs) {
    const result = [];

    for (let i = 0; i < ids.length; i += size) {
        const batch = ids.slice(i, i + size);

        console.log("Загружаю пачку:", batch.join(", "));

        const items = await Promise.all(
            batch.map(id =>
                getJson(
                    `https://rickandmortyapi.com/api/character/${id}`
                )
            )
        );

        result.push(...items);

        if (i + size < ids.length) {
            await delay(pauseMs);
        }
    }

    return result;
}

// Test
const characters = await loadInBatches(
    [1, 2, 3, 4, 5, 6, 7],
    3,
    500
);

console.log(characters.map(c => c.name));
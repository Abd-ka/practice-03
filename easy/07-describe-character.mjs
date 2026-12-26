import { getJson } from "./06-get-json.mjs";

async function describeCharacter(id) {
    const c = await getJson(
        `https://rickandmortyapi.com/api/character/${id}`
    );

    return `${c.name} — ${c.species}, ${c.status}`;
}

// Tests
console.log(await describeCharacter(1));
console.log(await describeCharacter(2));

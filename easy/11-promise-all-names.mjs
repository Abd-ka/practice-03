import { getJson } from "./06-get-json.mjs";

async function getCharacterNames(ids) {
    const characters = await Promise.all(
        ids.map(id =>
            getJson(`https://rickandmortyapi.com/api/character/${id}`)
        )
    );

    return characters.map(character => character.name);
}

// Test
console.log(await getCharacterNames([1, 2, 3, 4, 5]));
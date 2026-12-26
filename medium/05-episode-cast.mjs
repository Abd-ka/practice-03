import { getJson } from "../easy/06-get-json.mjs";

async function getEpisodeCast(code) {
    // Get episode information
    const { results } = await getJson(
        `https://rickandmortyapi.com/api/episode/?episode=${code}`
    );

    if (!results.length) {
        throw new Error("Эпизод не найден");
    }

    const episode = results[0];

    // Extract character IDs
    const ids = episode.characters.map(url =>
        url.split("/").at(-1)
    );

    // Get all characters in one request
    const response = await getJson(
        `https://rickandmortyapi.com/api/character/${ids.join(",")}`
    );

    // API returns an object for one character
    // and an array for multiple characters
    const characters = Array.isArray(response)
        ? response
        : [response];

    return {
        title: episode.name,
        cast: characters.map(character => character.name)
    };
}

// Test
const { title, cast } = await getEpisodeCast("S01E01");

console.log(title);
console.log(cast.length);
console.log(cast.slice(0, 4));
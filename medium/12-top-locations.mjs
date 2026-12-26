import { getJson } from "../easy/06-get-json.mjs";

async function topLocations(n) {
    const { results } = await getJson(
        "https://rickandmortyapi.com/api/location"
    );

    return results
        .toSorted((a, b) => b.residents.length - a.residents.length)
        .slice(0, n)
        .map(location =>
            `${location.name} — ${location.residents.length}`
        );
}

// Test
console.log(await topLocations(5));
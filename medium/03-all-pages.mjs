import { getJson } from "../easy/06-get-json.mjs";

async function getAllPages(url) {
    const all = [];
    let next = url;

    while (next) {
        const page = await getJson(next);

        all.push(...page.results);

        next = page.info.next;
    }

    return all;
}

// Tests
const aliens = await getAllPages(
    "https://rickandmortyapi.com/api/character/?species=Alien"
);

console.log("Aliens:", aliens.length);

const locations = await getAllPages(
    "https://rickandmortyapi.com/api/location"
);

console.log("Locations:", locations.length);
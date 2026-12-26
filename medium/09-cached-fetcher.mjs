import { getJson } from "../easy/06-get-json.mjs";

function createCachedFetcher() {
    const cache = new Map();
    let requests = 0;

    return {
        get(url) {
            if (cache.has(url)) {
                return cache.get(url);
            }

            requests++;

            const promise = getJson(url).catch(error => {
                cache.delete(url);
                throw error;
            });

            cache.set(url, promise);

            return promise;
        },

        get requestCount() {
            return requests;
        }
    };
}

// Tests
const api = createCachedFetcher();

const [a, b] = await Promise.all([
    api.get("https://rickandmortyapi.com/api/character/1"),
    api.get("https://rickandmortyapi.com/api/character/1")
]);

console.log(a === b);

await api.get("https://rickandmortyapi.com/api/character/2");

console.log(api.requestCount);
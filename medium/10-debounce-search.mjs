import { delay } from "../easy/01-print-with-delay.mjs";
import { searchCharacters } from "./08-search-404.mjs";

function debounce(fn, ms) {
    let timerId;

    return (...args) => {
        clearTimeout(timerId);

        timerId = setTimeout(() => {
            fn(...args);
        }, ms);
    };
}

const search = debounce(async (query) => {
    console.log("Ищем:", query);
    console.log(await searchCharacters(query));
}, 300);

// Simulate typing
for (const query of ["r", "ri", "ric", "rick"]) {
    search(query);
    await delay(100);
}

// Wait for debounce to finish
await delay(350);

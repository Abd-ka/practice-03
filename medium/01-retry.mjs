import { delay } from "../easy/01-print-with-delay.mjs";
import { getJson } from "../easy/06-get-json.mjs";

async function retry(fn, attempts, delayMs = 0) {
    let lastError;

    for (let i = 1; i <= attempts; i++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;

            console.log(
                `Попытка ${i} не удалась: ${error.message}`
            );

            if (i < attempts) {
                await delay(delayMs);
            }
        }
    }

    throw lastError;
}

// Test 1
let calls = 0;

async function unstable() {
    calls++;

    if (calls < 3) {
        throw new Error("сбой сети");
    }

    return "ок";
}

console.log(await retry(unstable, 5, 100));

// Test 2
try {
    await retry(
        () => getJson(
            "https://jsonplaceholder.typicode.com/users/999"
        ),
        2,
        100
    );
} catch (error) {
    console.log("Итог:", error.message);
}
import { getJson } from "./06-get-json.mjs";

function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

function withTimeout(promise, ms) {
    let timer;

    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => {
            reject(new Error(`Таймаут ${ms} мс`));
        }, ms);
    });

    return Promise.race([promise, timeout])
        .finally(() => clearTimeout(timer));
}

// Test 1
const fast = delay(100).then(() => "успели");
console.log(await withTimeout(fast, 500));

// Test 2
try {
    await withTimeout(delay(1000), 200);
} catch (error) {
    console.log(error.message);
}

// Test 3
const user = await withTimeout(
    getJson("https://jsonplaceholder.typicode.com/users/1"),
    3000
);

console.log(user.name);
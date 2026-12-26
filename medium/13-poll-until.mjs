import { delay } from "../easy/01-print-with-delay.mjs";

async function pollUntil(fn, isDone, intervalMs, maxAttempts) {
    for (let i = 1; i <= maxAttempts; i++) {
        const value = await fn();

        if (isDone(value)) {
            return value;
        }

        if (i < maxAttempts) {
            await delay(intervalMs);
        }
    }

    throw new Error(
        `Не дождались за ${maxAttempts} попыток`
    );
}

// Test 1
let calls = 0;

async function getReportStatus() {
    calls++;

    return {
        status: calls < 3 ? "processing" : "done"
    };
}

const report = await pollUntil(
    getReportStatus,
    r => r.status === "done",
    1000,
    5
);

console.log(report, calls);

// Test 2
try {
    await pollUntil(
        async () => ({ status: "processing" }),
        r => r.status === "done",
        100,
        3
    );
} catch (error) {
    console.log(error.message);
}
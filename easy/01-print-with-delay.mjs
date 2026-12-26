export function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

export async function printWithDelay(messages, ms) {
    for (const message of messages) {
        await delay(ms);
        console.log(message);
    }
}
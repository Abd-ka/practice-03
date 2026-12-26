// A
console.log("A");
setTimeout(() => console.log("B"));
Promise.resolve().then(() => console.log("C"));
console.log("D");

await new Promise(resolve => setTimeout(resolve, 10));

// B
async function f() {
    console.log(1);
    await null;
    console.log(2);
}

console.log(3);
f();
console.log(4);

await new Promise(resolve => setTimeout(resolve, 10));

// C
setTimeout(() => console.log("t1"), 0);

setTimeout(() => {
    console.log("t2");
    Promise.resolve().then(() => console.log("p"));
}, 0);

setTimeout(() => console.log("t3"), 0);

await new Promise(resolve => setTimeout(resolve, 10));

// D
new Promise(resolve => {
    console.log("executor");
    resolve();
}).then(() => console.log("then"));

console.log("after");
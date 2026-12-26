import { getJson } from "./06-get-json.mjs";

async function countOpenTodos(userId) {
    const todos = await getJson(
        `https://jsonplaceholder.typicode.com/todos?userId=${userId}`
    );

    return todos.filter(todo => !todo.completed).length;
}

async function getOpenTodoTitles(userId) {
    const todos = await getJson(
        `https://jsonplaceholder.typicode.com/todos?userId=${userId}`
    );

    return todos
        .filter(todo => !todo.completed)
        .map(todo => todo.title);
}

console.log(await countOpenTodos(1));
console.log(await getOpenTodoTitles(1));
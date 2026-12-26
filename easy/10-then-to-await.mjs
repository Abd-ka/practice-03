import { getJson } from "./06-get-json.mjs";

const JP = "https://jsonplaceholder.typicode.com";

async function countFirstPostComments(userId) {
    try {
        const user = await getJson(`${JP}/users/${userId}`);

        const posts = await getJson(
            `${JP}/posts?userId=${user.id}`
        );

        const comments = await getJson(
            `${JP}/comments?postId=${posts[0].id}`
        );

        return comments.length;

    } catch (error) {
        console.error("Не удалось:", error.message);
        return 0;
    }
}

// Tests
console.log(await countFirstPostComments(1));
console.log(await countFirstPostComments(999));
import { getJson } from "../easy/06-get-json.mjs";

const JP = "https://jsonplaceholder.typicode.com";

async function getUserStats(userId) {
    const start = Date.now();

    // Load user and posts in parallel
    const [user, posts] = await Promise.all([
        getJson(`${JP}/users/${userId}`),
        getJson(`${JP}/posts?userId=${userId}`)
    ]);

    // Load comments for all posts in parallel
    const commentLists = await Promise.all(
        posts.map(post =>
            getJson(`${JP}/comments?postId=${post.id}`)
        )
    );

    const comments = commentLists.reduce(
        (sum, list) => sum + list.length,
        0
    );

    console.log("Время:", Date.now() - start, "мс");

    return {
        name: user.name,
        posts: posts.length,
        comments
    };
}

// Test
console.log(await getUserStats(1));
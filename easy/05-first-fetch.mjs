async function getUserName(id) {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    const user = await response.json();

    return user.name;
}

// Tests
console.log(await getUserName(1));
console.log(await getUserName(2));
console.log(await getUserName(999));

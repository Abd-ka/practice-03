const maybe = (value, name) => new Promise((resolve, reject) => {
    setTimeout(() => {
        Math.random() < 0.8
            ? resolve(value)
            : reject(new Error(name));
    }, 100);
});

const getAuth = () => maybe("token-123", "auth");
const getUser = (token) => maybe(42, "user");
const getOrder = (token, userId) =>
    maybe({ id: 7, total: 1500 }, "order");
const getData = (token) => maybe({ theme: "dark" }, "data");

async function fetchData() {
    let token;

    try {
        token = await getAuth();
    } catch {
        return null;
    }

    const result = { token };

    const [userRes, dataRes] = await Promise.allSettled([
        getUser(token),
        getData(token)
    ]);

    if (dataRes.status === "fulfilled") {
        result.data = dataRes.value;
    }

    if (userRes.status === "fulfilled") {
        result.userId = userRes.value;

        try {
            result.order = await getOrder(token, result.userId);
        } catch {
            // Заказ не получен
        }
    }

    return result;
}

// Run 12 times
for (let i = 1; i <= 12; i++) {
    console.log(`Запуск ${i}:`, await fetchData());
}
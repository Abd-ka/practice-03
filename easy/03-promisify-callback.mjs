function getWeather(city, callback) {
    setTimeout(() => {
        if (!city) callback(new Error("Город не указан"), null);
        else callback(null, { city, temp: 12 });
    }, 300);
}

function getWeatherAsync(city) {
    return new Promise((resolve, reject) => {
        getWeather(city, (error, data) => {
            if (error) {
                reject(error);
            } else {
                resolve(data);
            }
        });
    });
}

// Tests
const weather = await getWeatherAsync("Москва");
console.log(weather);

try {
    await getWeatherAsync("");
} catch (error) {
    console.log(error.message);
}
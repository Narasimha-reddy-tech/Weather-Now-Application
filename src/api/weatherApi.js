
const weatherCodeMap = {
    0: { icon: "01d", description: "Clear sky" },
    1: { icon: "02d", description: "Mainly clear" },
    2: { icon: "03d", description: "Partly cloudy" },
    3: { icon: "04d", description: "Overcast" },
    45: { icon: "50d", description: "Fog" },
    48: { icon: "50d", description: "Depositing rime fog" },
    51: { icon: "09d", description: "Light drizzle" },
    53: { icon: "09d", description: "Moderate drizzle" },
    55: { icon: "09d", description: "Dense drizzle" },
    61: { icon: "09d", description: "Slight rain" },
    63: { icon: "09d", description: "Moderate rain" },
    65: { icon: "09d", description: "Heavy rain" },
    71: { icon: "13d", description: "Slight snow" },
    73: { icon: "13d", description: "Moderate snow" },
    75: { icon: "13d", description: "Heavy snow" },
    80: { icon: "09d", description: "Slight rain showers" },
    81: { icon: "09d", description: "Moderate rain showers" },
    82: { icon: "09d", description: "Heavy rain showers" },
    95: { icon: "11d", description: "Thunderstorm" },
    96: { icon: "11d", description: "Thunderstorm with slight hail" },
    99: { icon: "11d", description: "Thunderstorm with heavy hail" },
};

const fetchWeatherByCity = async (city) => {
    try {
        // 1️⃣ Get city coordinates
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
        );
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) return null;

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2️⃣ Fetch current weather + hourly metrics
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m,surface_pressure,precipitation`
        );
        const weatherData = await weatherRes.json();

        const latestIndex = weatherData.hourly.time.length - 1;

        const code = weatherData.current_weather.weathercode;
        const weatherInfo = weatherCodeMap[code] || { icon: "01d", description: "Clear sky" };

        // 3️⃣ Return formatted data
        return {
            name: `${name}, ${country}`,
            main: {
                temp: weatherData.current_weather?.temperature || 0,
                pressure: weatherData.hourly.surface_pressure[latestIndex] || 0,
                humidity: weatherData.hourly.relative_humidity_2m[latestIndex] || 0,
            },
            wind: {
                speed: weatherData.current_weather?.windspeed || 0,
            },
            precipitation: weatherData.hourly.precipitation[latestIndex] || 0,
            weather: [
                {
                    description: weatherInfo.description,
                    icon: weatherInfo.icon,
                },
            ],
        };
    } catch (error) {
        console.log(error.name);
        return null;
    }
};

export default fetchWeatherByCity;


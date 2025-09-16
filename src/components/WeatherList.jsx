import React, { useEffect, useState } from 'react';
import fetchWeatherByCity from '../api/weatherApi';
import WeatherCard from './WeatherCard';
import SearchBar from './SearchBar';

const WeatherList = () => {
    const [cityData, setCityData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [searchCity, setSearchCity] = useState('Hyderabad');

    const getWeather = async (cityName) => {
        if (!cityName?.trim()) return setError("Please enter a city name");

        setIsLoading(true);
        setError('');
        setCityData(null);

        try {
            const result = await fetchWeatherByCity(cityName);
            if (!result?.main || !result?.weather) throw new Error("City not found");
            setCityData(result);
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getWeather(searchCity);

        // Auto-refresh every 5 minutes
        const interval = setInterval(() => getWeather(searchCity), 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, [searchCity]);

    const handleSearch = (city) => setSearchCity(city);

    return (
        <div className="light-mode min-vh-100">
            <div className="container py-4" style={{ maxWidth: "900px" }}>
                <h1 className="app-header">🌤️ Weather Now</h1>
                <div className="mb-3">
                    <SearchBar onSearch={handleSearch} />
                </div>

                {isLoading && <h2 className="text-center my-5">Loading...</h2>}
                {error && !isLoading && <h2 className="text-center text-danger my-5">{error}</h2>}
                {cityData && !isLoading && !error && <WeatherCard ele={cityData} />}
            </div>
        </div>
    );
};

export default WeatherList;

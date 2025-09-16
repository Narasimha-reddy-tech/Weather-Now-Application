import React from "react";

const WeatherCard = ({ ele }) => {
    const { name, main, weather, wind, precipitation } = ele;

    const temp = main?.temp || 0;
    const humidity = main?.humidity || 0;
    const windSpeed = wind?.speed || 0;
    const prec = precipitation || 0;
    const pressure = main?.pressure || 0;
    const description = weather[0]?.description || "";
    const icon = weather[0]?.icon || "01d";

    return (
        <div className="weather-card">
            <div className="card-header text-center">
                <img
                    src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                    alt={description}
                    className="weather-icon"
                />
                <h3>{name}</h3>
                <p>{description}</p>
            </div>
            <div className="metrics-grid">
                <div className="metric-card temperature">
                    <div className="metric-title">Temperature</div>
                    <div className="metric-value">{temp}°C</div>
                </div>
                <div className="metric-card humidity">
                    <div className="metric-title">Humidity</div>
                    <div className="metric-value">{humidity}%</div>
                </div>
                <div className="metric-card wind-speed">
                    <div className="metric-title">Wind Speed</div>
                    <div className="metric-value">{windSpeed} km/h</div>
                </div>
                <div className="metric-card precipitation">
                    <div className="metric-title">Precipitation</div>
                    <div className="metric-value">{prec > 0 ? `${prec} mm` : "No rain"}</div>
                </div>
                <div className="metric-card pressure">
                    <div className="metric-title">Pressure</div>
                    <div className="metric-value">{pressure} hPa</div>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;

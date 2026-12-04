
import { useEffect, useState } from "react";
import cities from "../cities";
import { getWeather } from "../api";

function Weather() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState(
    () => localStorage.getItem("temperatureUnit") || "C"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getWeather({
          lat: selectedCity.lat,
          lon: selectedCity.lon,
        });

        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [selectedCity]);

  useEffect(() => {
    localStorage.setItem("temperatureUnit", unit);
  }, [unit]);

  const temperature = (value) => {
    const result =
      unit === "F" ? (value * 9) / 5 + 32 : value;

    return result.toFixed(1);
  };

  const degree = "\u00B0";

  const handleCityChange = (event) => {
    const city = cities.find(
      (item) => item.name === event.target.value
    );

    if (city) setSelectedCity(city);
  };

  return (
    <section className="weather-section">
      <div className="weather-heading">
        <p className="eyebrow">YOUR DAILY WEATHER UPDATE</p>
        <h1>Weather Dashboard</h1>
        <p>Your weather, wherever you are.</p>
      </div>

      <div className="weather-controls">
        <div className="city-control">
          <label htmlFor="city">Select a city</label>
          <select
            id="city"
            value={selectedCity.name}
            onChange={handleCityChange}
          >
            {cities.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        <div className="unit-control">
          <span>Temperature</span>
          <button
            className={unit === "C" ? "unit active" : "unit"}
            onClick={() => setUnit("C")}
          >
            {degree}C
          </button>
          <button
            className={unit === "F" ? "unit active" : "unit"}
            onClick={() => setUnit("F")}
          >
            {degree}F
          </button>
        </div>
      </div>

      {loading && (
        <p className="status">Loading weather...</p>
      )}

      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <div className="weather-location">
            <div>
              <p className="location-label">CURRENT LOCATION</p>
              <h2>
                {weather.name}, {weather.sys.country}
              </h2>
              <p className="weather-description">
                {weather.weather[0].description}
              </p>
            </div>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
              className="weather-icon"
            />
          </div>

          <div className="temperature-display">
            <span className="temperature-value">
              {temperature(weather.main.temp)}
            </span>
            <span className="temperature-unit">
              {degree}{unit}
            </span>
          </div>

          <p className="temperature-caption">
            Current temperature
          </p>

          <div className="weather-details">
            <div className="detail-box">
              <span>Feels Like</span>
              <strong>
                {temperature(weather.main.feels_like)}{degree}{unit}
              </strong>
            </div>

            <div className="detail-box">
              <span>Humidity</span>
              <strong>{weather.main.humidity}%</strong>
            </div>

            <div className="detail-box">
              <span>Wind Speed</span>
              <strong>{weather.wind.speed} m/s</strong>
            </div>
          </div>
        </div>
      )}

      <p className="api-note">
        Live weather data powered by OpenWeatherMap
      </p>
    </section>
  );
}

export default Weather;

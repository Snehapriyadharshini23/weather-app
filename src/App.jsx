

import { useState } from "react";
import axios from "axios";
import "./App.css";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm } from "react-icons/wi";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [theme, setTheme] = useState("light");

  const API_KEY = "1a9475325012fbce501c12f91b199f3c";

  const fetchWeather = async () => {
    const cityName = city.trim();
    if (!cityName) {
      alert("Please enter a city name");
      return;
    }

    try {
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      setWeather(weatherRes.data);

      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const daily = forecastRes.data.list.filter((_, i) => i % 8 === 0);
      setForecast(daily);
    } catch (err) {
      console.error("Error fetching weather:", err.response?.data || err);
      alert("City not found. Please check the spelling.");
    }
  };

  
  const changeBackground = () => {
  if (!weather) return `${process.env.PUBLIC_URL}/weather-bg/clear.png`;

  const main = weather.weather[0].main.toLowerCase();
  const desc = weather.weather[0].description.toLowerCase();
  const temp = weather.main.temp;

  // Merge both into one easier-to-check text
  const condition = `${main} ${desc}`;
  //if (temp <= 5) return `${process.env.PUBLIC_URL}/weather-bg/snow.png`;
  // Prioritize special weather types first
  if (condition.includes("thunder")) return `${process.env.PUBLIC_URL}/weather-bg/thunder.png`;
  if (condition.includes("rain") || condition.includes("drizzle")) return `${process.env.PUBLIC_URL}/weather-bg/rainy.png`;
  
  if (condition.includes("snow")) return `${process.env.PUBLIC_URL}/weather-bg/snow.png`;
  if (condition.includes("fog") || condition.includes("mist") || condition.includes("haze")) return `${process.env.PUBLIC_URL}/weather-bg/foggy.png`;
  if (temp <= 5) return `${process.env.PUBLIC_URL}/weather-bg/snow.png`;
  if (condition.includes("clear")) return `${process.env.PUBLIC_URL}/weather-bg/sunny.png`;
  if (condition.includes("cloud")) return `${process.env.PUBLIC_URL}/weather-bg/cloudy.png`;

  return `${process.env.PUBLIC_URL}/weather-bg/clear.png`;
};

  const renderIcon = (condition) => {
    if (condition.includes("cloud")) return <WiCloud size={64} />;
    if (condition.includes("rain")) return <WiRain size={64} />;
    if (condition.includes("clear")) return <WiDaySunny size={64} />;
    if (condition.includes("snow")) return <WiSnow size={64} />;
    if (condition.includes("thunder")) return <WiThunderstorm size={64} />;
    return <WiCloud size={64} />;
  };

  return (
    <div
      className={`app ${theme}`}
      style={{
        backgroundImage: `url(${changeBackground()})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1>🌤 Weather Explorer</h1>
      <p>Stay updated with the latest weather conditions</p>

      {/* Search */}
      <div className="search">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {/* Current Weather */}
      {weather && (
        <div className="weather-info">
          <h2>{weather.name}</h2>
          {renderIcon(weather.weather[0].main.toLowerCase())}
          <p>{Math.round(weather.main.temp)}°C</p>
          <p>{weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} km/h</p>
        </div>
      )}

      {/* Forecast */}
      {forecast.length > 0 && (
        <div className="forecast">
          {forecast.map((day, index) => (
            <div key={index} className="forecast-day">
              <p>
                {new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" })}
              </p>
              {renderIcon(day.weather[0].main.toLowerCase())}
              <p>{Math.round(day.main.temp)}°C</p>
            </div>
          ))}
        </div>
      )}

      {/* Theme Toggle */}
      <button className="theme-toggle" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default App;
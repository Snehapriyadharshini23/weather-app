import React from "react";

export default function WeatherCard({ weather }) {
  if (!weather) return null;
  const { location, current } = weather;

  return (
    <div className="weather-card">
      <h2>{location.name}, {location.country}</h2>
      <img src={current.condition.icon} alt={current.condition.text} />
      <h3>{current.temp_c}°C</h3>
      <p>{current.condition.text}</p>
      <p>Humidity: {current.humidity}%</p>
      <p>Wind: {current.wind_kph} km/h</p>
    </div>
  );
}

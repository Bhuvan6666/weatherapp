import React, { useState } from "react";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from "react-icons/wi";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "05c734116cae931e8edcbf873279135f"; // replace with your OpenWeather key

  const fetchWeather = () => {
    if (!city) return alert("Please enter a city!");
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === "404") alert("City not found!");
        else setWeather(data);
      })
      .catch((err) => console.log(err));
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Clear":
        return <WiDaySunny size={60} color="orange" />;
      case "Clouds":
        return <WiCloud size={60} color="gray" />;
      case "Rain":
        return <WiRain size={60} color="blue" />;
      case "Snow":
        return <WiSnow size={60} color="lightblue" />;
      case "Thunderstorm":
        return <WiThunderstorm size={60} color="purple" />;
      default:
        return <WiCloud size={60} color="gray" />;
    }
  };

  const getBackgroundClass = (condition) => {
    switch (condition) {
      case "Clear":
        return "clear-bg";
      case "Clouds":
        return "clouds-bg";
      case "Rain":
        return "rain-bg";
      case "Snow":
        return "snow-bg";
      case "Thunderstorm":
        return "storm-bg";
      default:
        return "default-bg";
    }
  };

  return (
    <div
      className={`App ${weather ? getBackgroundClass(weather.weather[0].main) : "default-bg"}`}
    >
      <h1>Weather App 🌤️</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {weather && (
        <div className="weather-card">
          {getWeatherIcon(weather.weather[0].main)}
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Condition: {weather.weather[0].main}</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;

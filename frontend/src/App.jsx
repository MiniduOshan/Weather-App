import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    try {
      setError("");
      const response = await fetch(`http://localhost:5000/api/weather?city=${city}`);
      const data = await response.json();

      if (data.error) {
        setError(data.error);
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError("Failed to fetch weather data");
      setWeather(null);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700">
      {/* Card */}
      <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-10 text-center max-w-md w-full">
        <h1 className="text-5xl font-bold text-white drop-shadow-md">
          Weather App
        </h1>
        <p className="mt-4 text-lg text-gray-100">
          Get current weather instantly
        </p>

        {/* Input */}
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          type="text"
          placeholder="Enter city name"
          className="mt-6 w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />

        {/* Button */}
        <button
          onClick={handleSearch}
          className="mt-6 px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold rounded-full shadow-lg transition-transform transform hover:scale-105"
        >
          Find Weather
        </button>

        {/* Error */}
        {error && <p className="mt-4 text-red-300">{error}</p>}

        {/* Weather Result */}
        {weather && (
          <div className="mt-6 bg-white/30 p-6 rounded-xl text-white">
            <h2 className="text-3xl font-bold">{weather.city}</h2>
            <img
              className="mx-auto"
              src={`http://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.description}
            />
            <p className="text-2xl">{weather.temperature}°C</p>
            <p className="capitalize">{weather.description}</p>
            <p>💧 Humidity: {weather.humidity}%</p>
            <p>🌬 Wind: {weather.wind} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

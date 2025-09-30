import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    try {
      setLoading(true);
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
      setError("Failed to fetch weather data");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 px-4">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl shadow-xl p-8 text-center w-full max-w-lg transition-all duration-300">
        <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-md">Weather App</h1>
        <p className="text-lg text-gray-100 mb-6">Check current weather instantly</p>

        {/* Search Box */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
            type="text"
            placeholder="Enter city name"
            aria-label="City name"
            className="w-full sm:flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold rounded-full shadow-md transition-transform transform hover:scale-105"
            aria-label="Search weather"
          >
            {loading ? "Loading..." : "Find Weather"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="mt-4 text-red-200 text-sm flex items-center justify-center gap-2">
            <span role="img" aria-label="error">⚠️</span>
            {error}
          </p>
        )}

        {/* Weather Result */}
        {weather && !error && (
          <div className="mt-6 bg-white/30 p-6 rounded-xl text-white shadow-inner animate-fade-in">
            <h2 className="text-3xl font-bold mb-2">{weather.city}</h2>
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

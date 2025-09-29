import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// GET /api/weather?city=Colombo
app.get("/api/weather", async (req, res) => {
  try {
    const { city } = req.query;
    if (!city || !city.trim()) {
      return res.status(400).json({ error: "City is required" });
    }

    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Server missing API key" });
    }

    const url = "https://api.openweathermap.org/data/2.5/weather";
    const params = { q: city.trim(), appid: apiKey, units: "metric" };

    const { data } = await axios.get(url, { params });

    const weatherData = {
      city: data.name,
      temperature: Math.round(data.main.temp),
      description: data.weather?.[0]?.description || "n/a",
      humidity: data.main.humidity,
      wind: data.wind.speed,
      icon: data.weather?.[0]?.icon || "01d"
    };

    res.json(weatherData);
  } catch (err) {
    // If OpenWeather returns 404 for unknown city
    if (err.response?.status === 404) {
      return res.status(404).json({ error: "City not found" });
    }
    console.error("Weather error:", err.message);
    res.status(500).json({ error: "Error fetching weather data" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

# 🌦️ Weather App (React + Node + Tailwind)

A full-stack **Weather App** that shows **current weather** (temperature, humidity, wind speed, and description) for any city.  
Built with **React (frontend)**, **Node/Express (backend)**, and **Tailwind CSS** for design.

---

## 🚀 Features
- Search by **city name**.
- Displays:
  - 🌡 Temperature (°C)
  - ☁️ Weather description
  - 💧 Humidity
  - 🌬 Wind speed
  - 🌆 Weather icon
- Clean **Tailwind CSS UI**.
- **Backend proxy** keeps API key safe.

---

## 📂 Project Structure
```
weather-app/
├── backend/             # Node + Express server
│   ├── routes/weather.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/            # React + Tailwind
│   ├── src/App.jsx
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

---

## ⚙️ Setup (Local Development)

### 1️⃣ Clone the repo
```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2️⃣ Backend setup
```bash
cd backend
npm install
```

Create a `.env` file:
```env
WEATHER_API_KEY=your_openweather_api_key
PORT=5000
```

Run backend:
```bash
npm start
```
Server runs at 👉 `http://localhost:5000`

### 3️⃣ Frontend setup
```bash
cd frontend
npm install
```

Start React app:
```bash
npm run dev
```
Frontend runs at 👉 `http://localhost:5173`

---

## 🔗 API Example

Request:
```
GET http://localhost:5000/api/weather?city=Colombo
```

Response:
```json
{
  "city": "Colombo",
  "temperature": 29,
  "description": "clear sky",
  "humidity": 70,
  "wind": 3.5,
  "icon": "01d"
}
```
## 🛠 Tech Stack
- **Frontend**: React, Tailwind CSS  
- **Backend**: Node.js, Express  
- **API**: OpenWeather API  

---

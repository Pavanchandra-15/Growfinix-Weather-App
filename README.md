# 🌦️ Weather App

A responsive weather application built during my internship at **Growfinix Technologies**.  
The app provides **real-time weather data** and **5-day forecasts** using the [OpenWeather API](https://openweathermap.org/).  
It includes **auto-location detection**, **search by city**, **dark mode toggle**, and a **modern UI with TailwindCSS**.

---

## ✨ Features
- 🔍 Search weather by **city name**
- 📍 **Auto-detect location** (via browser geolocation)
- 🌡️ Current weather card with:
  - Temperature
  - Feels-like
  - Humidity
  - Wind speed
- 📅 **5-day forecast** (center-aligned scrollable cards)
- 🌙 **Dark/Light mode toggle**
- ⚡ Error handling & loading spinner
- 📱 Fully responsive design

---

## 🛠️ Tech Stack
- **React + Vite** (frontend framework)
- **TailwindCSS v2** (styling)
- **Axios** (API requests)
- **React Icons** (weather & UI icons)
- **OpenWeather API** (data source)

---

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2️⃣ Install dependencies  
```
npm install
```
### 3️⃣ Setup environment variables 
Create a .env file in the root directory: 
```
VITE_OPENWEATHER_KEY=your_api_key_here
```
You can get a free API key from [OpenWeather](https://home.openweathermap.org/)
.

### 4️⃣ Run the development server
```
npm run dev
```
## 📦 Build for Production
```
npm run build
```
## 📸 Screenshots
Light Mode
![Light mode](src/assets/light-mde.jpg)
Dark Mode
![Dark mode](src/assets/dark-mode.jpg)

## 🙌 Credits
Developed during my internship at Growfinix Technologies as a Front-end Developer intern.  
Company : Growfinix Technologies  
Duration : 3 months  


import { useState, useEffect } from "react";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import { getCurrentWeather, getWeatherByCoords, getForecast } from "./services/weatherService";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ErrorMessage from "./components/ErrorMessage";
import Loader from "./components/Loader";

// ✅ Helper: extract one forecast per day (prefer 12:00 slots)
function extractDailyForecasts(list, days = 5) {
  const midday = list.filter((item) => item.dt_txt && item.dt_txt.includes("12:00:00"));
  if (midday.length >= days) return midday.slice(0, days);

  // fallback: first entry per day
  const map = {};
  for (const item of list) {
    const dayKey = new Date(item.dt * 1000).toISOString().split("T")[0];
    if (!map[dayKey]) map[dayKey] = item;
  }
  return Object.values(map).slice(0, days);
}

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Auto-location on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          setLoading(true);
          const data = await getWeatherByCoords(position.coords.latitude, position.coords.longitude);
          setWeather(data);

          const forecastData = await getForecast(data.name);
          setForecast(extractDailyForecasts(forecastData.list));
          setError("");
        } catch (err) {
          console.error("Auto-location error:", err);
          setError("Could not fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      });
    }
  }, []);

  // ✅ Handle search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    try {
      const data = await getCurrentWeather(city);
      setWeather(data);

      const forecastData = await getForecast(city);
      setForecast(extractDailyForecasts(forecastData.list));

      setError("");
    } catch {
      setError("City not found. Try again!");
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-blue-600 dark:from-gray-900 dark:to-gray-700 flex flex-col">
      {/* ✅ Header */}
      <Header />

      {/* ✅ Main content */}
      <main className="flex flex-col items-center justify-center flex-1 p-6">
        <form onSubmit={handleSearch} className="mb-6 flex">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="px-4 py-2 rounded-l-md outline-none"
          />
          <button
            type="submit"
            className="bg-yellow-400 px-4 py-2 rounded-r-md font-bold"
          >
            Search
          </button>
        </form>

        {/* ✅ Error */}
        {error && <ErrorMessage message={error} />}

        {/* ✅ Loader */}
        {loading && <Loader />}

        {/* ✅ Weather card */}
        {!loading && weather && <WeatherCard weather={weather} />}

        {/* ✅ Forecast row */}
        {!loading && forecast.length > 0 && (
          <div className="w-full flex justify-center mt-6">
            <div className="flex gap-4 overflow-x-auto px-4 max-w-4xl">
              {forecast.map((f) => (
                <ForecastCard key={f.dt} forecast={f} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
}

export default App;

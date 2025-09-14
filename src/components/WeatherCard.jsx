import {
  WiThermometer,
  WiStrongWind,
  WiHumidity,
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiFog,
} from "react-icons/wi";

function getWeatherIcon(condition) {
  if (condition.includes("cloud")) return <WiCloud size={48} />;
  if (condition.includes("rain")) return <WiRain size={48} />;
  if (condition.includes("snow")) return <WiSnow size={48} />;
  if (condition.includes("mist") || condition.includes("fog"))
    return <WiFog size={48} />;
  return <WiDaySunny size={48} />;
}

function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="max-w-sm mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 text-center text-black dark:text-white">
      <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
      <p className="text-gray-600 dark:text-gray-300 capitalize">
        {weather.weather[0].description}
      </p>
      <div className="flex justify-center mt-4">
        {getWeatherIcon(weather.weather[0].main.toLowerCase())}
      </div>
      <p className="text-5xl font-bold mt-4">
        {Math.round(weather.main.temp)}°C
      </p>

      <div className="flex justify-around mt-6 text-gray-700 dark:text-gray-300">
        <div className="flex flex-col items-center">
          <WiThermometer size={28} />
          <span className="text-sm">
            {Math.round(weather.main.feels_like)}°C
          </span>
        </div>
        <div className="flex flex-col items-center">
          <WiHumidity size={28} />
          <span className="text-sm">{weather.main.humidity}%</span>
        </div>
        <div className="flex flex-col items-center">
          <WiStrongWind size={28} />
          <span className="text-sm">{weather.wind.speed} m/s</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;

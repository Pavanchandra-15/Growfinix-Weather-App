function ForecastCard({ forecast }) {
  const date = new Date(forecast.dt * 1000);

  // Show day + time (e.g. "Mon, 12:00")
  const options = { weekday: "short", hour: "2-digit", minute: "2-digit" };
  const formattedDate = date.toLocaleString(undefined, options);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 text-center min-w-[130px] flex-shrink-0 text-black dark:text-white">
      <p className="text-sm font-semibold">{formattedDate}</p>
      <p className="capitalize text-gray-600 dark:text-gray-300">
        {forecast.weather[0].description}
      </p>
      <p className="text-xl font-bold mt-2">
        {Math.round(forecast.main.temp)}°C
      </p>
    </div>
  );
}

export default ForecastCard;

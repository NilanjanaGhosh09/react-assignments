
const descriptions = {
  0: "Clear Sky",
  1: "Mainly Clear",
  2: "Partly Cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Light Drizzle",
  53: "Drizzle",
  55: "Heavy Drizzle",
  61: "Light Rain",
  63: "Moderate Rain",
  65: "Heavy Rain",
  71: "Light Snow",
  73: "Snow",
  75: "Heavy Snow",
  80: "Rain Showers",
  81: "Rain Showers",
  82: "Heavy Showers",
  95: "Thunderstorm",
  96: "Thunderstorm",
  99: "Heavy Thunderstorm"
};

function getDescription(code) {
  return descriptions[code] || "Weather Information";
}

function getIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌡️";
}

function WeatherCard({ weather, city }) {
  return (
    <section className="weather-card">
      <p className="label">CURRENT WEATHER</p>
      <h2>{city}</h2>

      <div className="main-weather">
        <span className="main-icon">
          {getIcon(weather.weather_code)}
        </span>

        <div>
          <div className="temperature">
            {Math.round(weather.temperature_2m)}°C
          </div>
          <p>{getDescription(weather.weather_code)}</p>
        </div>
      </div>

      <div className="details">
        <div className="detail-box">
          <span>🌡️</span>
          <p>Feels Like</p>
          <strong>{Math.round(weather.apparent_temperature)}°C</strong>
        </div>

        <div className="detail-box">
          <span>💧</span>
          <p>Humidity</p>
          <strong>{weather.relative_humidity_2m}%</strong>
        </div>

        <div className="detail-box">
          <span>💨</span>
          <p>Wind Speed</p>
          <strong>{Math.round(weather.wind_speed_10m)} km/h</strong>
        </div>
      </div>
    </section>
  );
}

function ForecastList({ days }) {
  return (
    <section className="forecast-section">
      <h2>7-Day Forecast</h2>

      <div className="forecast-grid">
        {days.map((day, index) => (
          <div className="forecast-card" key={day.date}>
            <p className="forecast-day">
              {index === 0
                ? "Today"
                : new Date(day.date + "T12:00:00").toLocaleDateString(
                    "en-US",
                    { weekday: "short" }
                  )}
            </p>

            <span className="forecast-icon">
              {getIcon(day.code)}
            </span>

            <p className="forecast-condition">
              {getDescription(day.code)}
            </p>

            <strong>{Math.round(day.max)}°</strong>
            <span className="min-temp">{Math.round(day.min)}°</span>
          </div>
        ))}
      </div>
    </section>
  );
}

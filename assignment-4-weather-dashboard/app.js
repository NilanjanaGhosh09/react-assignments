
function App() {
  const [city, setCity] = React.useState("Kolkata");
  const [search, setSearch] = React.useState("Kolkata");
  const [weather, setWeather] = React.useState(null);
  const [forecast, setForecast] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  async function fetchWeather(cityName) {
    if (!cityName.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoResponse = await fetch(
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(cityName) +
        "&count=1&language=en&format=json"
      );

      if (!geoResponse.ok) {
        throw new Error("City search failed.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found. Please try another city.");
      }

      const place = geoData.results[0];

      const url =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=" + place.latitude +
        "&longitude=" + place.longitude +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
        "&timezone=auto&forecast_days=7";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Weather information is unavailable.");
      }

      const data = await response.json();

      setCity(
        place.name + (place.country ? ", " + place.country : "")
      );

      setWeather(data.current);

      setForecast(
        data.daily.time.map((date, index) => ({
          date: date,
          code: data.daily.weather_code[index],
          max: data.daily.temperature_2m_max[index],
          min: data.daily.temperature_2m_min[index]
        }))
      );

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    fetchWeather("Kolkata");
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    fetchWeather(search);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>☁️ WeatherNow</h1>
        <p>Your Daily Weather Companion</p>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Weather Dashboard</h2>
          <p>Check the current weather in your city.</p>
        </section>

        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Enter city name..."
          />

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Search"}
          </button>
        </form>

        {loading && (
          <p className="message">Loading weather information...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {weather && !loading && (
          <>
            <WeatherCard weather={weather} city={city} />
            <ForecastList days={forecast} />
          </>
        )}

        <p className="source">
          Weather data provided by Open-Meteo.
        </p>
      </main>

      <footer className="footer">
        Assignment 4 - Weather Dashboard | 2026
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

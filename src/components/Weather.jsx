import { useState, useEffect } from "react";
function Weather() {
  const [city, setCity] = useState("Hyderabad");
  const [inputCity, setInputCity] = useState("");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!city) return;

    const controller = new AbortController();

    async function fetchWeather() {
      try {
        const res = await fetch(
          `https://api.weatherbit.io/v2.0/current?city=${city}&key=0af0eb9e7bf0486ea4a4e68ed86ea45e`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setWeather(data.data[0]);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.log(err);
        }
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [city]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Weather Dashboard</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={inputCity}
        onChange={(e) => setInputCity(e.target.value)}
      />

      <button onClick={() => setCity(inputCity)}>Get Weather</button>

      {weather && (
        <div>
          <h3>{weather.city_name}</h3>
          <p>Temperature: {weather.temp}°C</p>
          <p>{weather.weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
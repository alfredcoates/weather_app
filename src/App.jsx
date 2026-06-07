import { useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import AirQuality from './components/AirQuality';
import { geocode, geocodeByZip, getCurrentWeather, getForecast, getAirQuality } from './api/weather';
import './App.css';

export default function App() {
  const [units, setUnits] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [aqi, setAqi] = useState(null);

  async function handleSearch(query) {
    setLoading(true);
    setError(null);
    try {
      let lat, lon;
      const isZip = /^\d{5}(-\d{4})?$/.test(query.trim());

      if (isZip) {
        const geo = await geocodeByZip(query.trim());
        lat = geo.lat;
        lon = geo.lon;
      } else {
        const results = await geocode(query);
        if (!results.length) throw new Error(`No location found for "${query}"`);
        lat = results[0].lat;
        lon = results[0].lon;
      }

      const [w, f, a] = await Promise.all([
        getCurrentWeather(lat, lon, units),
        getForecast(lat, lon, units),
        getAirQuality(lat, lon),
      ]);

      setWeather(w);
      setForecast(f);
      setAqi(a);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function toggleUnits() {
    const next = units === 'metric' ? 'imperial' : 'metric';
    setUnits(next);
    if (weather) {
      setLoading(true);
      try {
        const { coord } = weather;
        const [w, f] = await Promise.all([
          getCurrentWeather(coord.lat, coord.lon, next),
          getForecast(coord.lat, coord.lon, next),
        ]);
        setWeather(w);
        setForecast(f);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <div className="app">
      <header>
        <h1>⛅ Weather App</h1>
        <button className="unit-toggle" onClick={toggleUnits}>
          {units === 'metric' ? '°C → °F' : '°F → °C'}
        </button>
      </header>

      <SearchBar onSearch={handleSearch} loading={loading} />

      {error && <div className="error">{error}</div>}

      {!weather && !loading && !error && (
        <div className="placeholder">
          <p>Search for a city or zip code to see the weather.</p>
        </div>
      )}

      {loading && <div className="loading">Fetching weather data…</div>}

      {weather && !loading && (
        <div className="results">
          <CurrentWeather data={weather} aqi={aqi} units={units} />
          {forecast && <Forecast data={forecast} units={units} />}
          {aqi && <AirQuality data={aqi} />}
        </div>
      )}
    </div>
  );
}

const BASE = 'https://api.openweathermap.org';
const KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function geocode(query) {
  const url = `${BASE}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${KEY}`;
  return get(url);
}

export async function geocodeByZip(zip, country = 'US') {
  const url = `${BASE}/geo/1.0/zip?zip=${encodeURIComponent(zip)},${country}&appid=${KEY}`;
  return get(url);
}

export async function getCurrentWeather(lat, lon, units = 'metric') {
  const url = `${BASE}/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${KEY}`;
  return get(url);
}

export async function getForecast(lat, lon, units = 'metric') {
  const url = `${BASE}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&cnt=40&appid=${KEY}`;
  return get(url);
}

export async function getAirQuality(lat, lon) {
  const url = `${BASE}/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${KEY}`;
  return get(url);
}

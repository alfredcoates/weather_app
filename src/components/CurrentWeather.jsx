import { iconUrl, windDirection, formatTime } from '../utils';

export default function CurrentWeather({ data, aqi, units }) {
  const { weather, main, wind, visibility, sys, name, timezone } = data;
  const unit = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="card current-weather">
      <div className="current-header">
        <div>
          <h2>{name}, {sys.country}</h2>
          <p className="description">{weather[0].description}</p>
        </div>
        <img src={iconUrl(weather[0].icon)} alt={weather[0].description} />
      </div>

      <div className="temp-row">
        <span className="temp-main">{Math.round(main.temp)}{unit}</span>
        <span className="feels-like">Feels like {Math.round(main.feels_like)}{unit}</span>
      </div>

      <div className="stats-grid">
        <Stat label="High" value={`${Math.round(main.temp_max)}${unit}`} />
        <Stat label="Low" value={`${Math.round(main.temp_min)}${unit}`} />
        <Stat label="Humidity" value={`${main.humidity}%`} />
        <Stat label="Pressure" value={`${main.pressure} hPa`} />
        <Stat label="Wind" value={`${wind.speed} ${speedUnit} ${windDirection(wind.deg)}`} />
        <Stat label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} />
        <Stat label="Sunrise" value={formatTime(sys.sunrise, 'UTC')} />
        <Stat label="Sunset" value={formatTime(sys.sunset, 'UTC')} />
        {aqi && <AqiStat aqi={aqi} />}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  );
}

function AqiStat({ aqi }) {
  const { AQI_LABELS, AQI_COLORS } = { AQI_LABELS: ['', 'Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'], AQI_COLORS: ['', '#4caf50', '#8bc34a', '#ff9800', '#f44336', '#9c27b0'] };
  const idx = aqi.list[0].main.aqi;
  return (
    <div className="stat">
      <span className="stat-label">Air Quality</span>
      <span className="stat-value aqi-badge" style={{ color: AQI_COLORS[idx] }}>
        {AQI_LABELS[idx]}
      </span>
    </div>
  );
}

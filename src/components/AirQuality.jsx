import { AQI_LABELS, AQI_COLORS } from '../utils';

const POLLUTANTS = [
  { key: 'pm2_5', label: 'PM2.5', unit: 'μg/m³' },
  { key: 'pm10', label: 'PM10', unit: 'μg/m³' },
  { key: 'no2', label: 'NO₂', unit: 'μg/m³' },
  { key: 'o3', label: 'O₃', unit: 'μg/m³' },
  { key: 'so2', label: 'SO₂', unit: 'μg/m³' },
  { key: 'co', label: 'CO', unit: 'μg/m³' },
];

export default function AirQuality({ data }) {
  const entry = data.list[0];
  const idx = entry.main.aqi;
  const components = entry.components;

  return (
    <div className="card">
      <h3>Air Quality Index</h3>
      <div className="aqi-main" style={{ borderColor: AQI_COLORS[idx] }}>
        <span className="aqi-number">{idx}</span>
        <span className="aqi-label" style={{ color: AQI_COLORS[idx] }}>{AQI_LABELS[idx]}</span>
      </div>
      <div className="pollutants-grid">
        {POLLUTANTS.map(({ key, label, unit }) => (
          <div key={key} className="pollutant">
            <span className="pollutant-label">{label}</span>
            <span className="pollutant-value">{components[key]?.toFixed(1)} {unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

import { groupByDay, formatDay, iconUrl } from '../utils';

export default function Forecast({ data, units }) {
  const unit = units === 'metric' ? '°C' : '°F';
  const days = groupByDay(data.list);

  return (
    <div className="card">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {days.map(([day, entries]) => {
          const temps = entries.map(e => e.main.temp);
          const high = Math.round(Math.max(...temps));
          const low = Math.round(Math.min(...temps));
          const midEntry = entries[Math.floor(entries.length / 2)];
          const pop = Math.round(Math.max(...entries.map(e => e.pop || 0)) * 100);

          return (
            <div key={day} className="forecast-day">
              <span className="day-label">{formatDay(day)}</span>
              <img src={iconUrl(midEntry.weather[0].icon)} alt={midEntry.weather[0].description} />
              <span className="day-desc">{midEntry.weather[0].main}</span>
              <div className="day-temps">
                <span className="day-high">{high}{unit}</span>
                <span className="day-low">{low}{unit}</span>
              </div>
              {pop > 0 && <span className="day-pop">💧 {pop}%</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

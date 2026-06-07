export const AQI_LABELS = ['', 'Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
export const AQI_COLORS = ['', '#4caf50', '#8bc34a', '#ff9800', '#f44336', '#9c27b0'];

export function windDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

export function formatTime(unix, timezone) {
  return new Date(unix * 1000).toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDay(dtTxt) {
  return new Date(dtTxt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// Group 3-hour forecast entries by day
export function groupByDay(list) {
  const days = {};
  for (const item of list) {
    const day = item.dt_txt.split(' ')[0];
    if (!days[day]) days[day] = [];
    days[day].push(item);
  }
  return Object.entries(days).slice(0, 5);
}

export function iconUrl(icon) {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

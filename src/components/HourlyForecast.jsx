import { getWeatherIcon } from '../services/weatherApi';

export default function HourlyForecast({ weather }) {
  const { hourly } = weather;
  const now = new Date();
  const currentHour = now.getHours();

  // Find today's hours starting from current hour
  const todayStr = now.toISOString().split('T')[0];
  const hours = hourly.time
    .map((t, i) => ({
      time: t,
      temp: hourly.temperature_2m[i],
      humidity: hourly.relative_humidity_2m[i],
      code: hourly.weather_code[i],
      precipProb: hourly.precipitation_probability[i],
    }))
    .filter((h) => {
      const d = new Date(h.time);
      return (
        h.time.startsWith(todayStr) && d.getHours() >= currentHour
      );
    })
    .slice(0, 8);

  if (hours.length === 0) return null;

  return (
    <div className="forecast-section">
      <h2 className="section-title">Pronóstico por horas</h2>
      <div className="hourly-scroll">
        {hours.map((h, i) => {
          const d = new Date(h.time);
          const label = i === 0 ? 'Ahora' : d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
          return (
            <div key={h.time} className={`hourly-card ${i === 0 ? 'hourly-card--now' : ''}`}>
              <p className="hourly-time">{label}</p>
              <div className="hourly-icon">{getWeatherIcon(h.code)}</div>
              <p className="hourly-temp">{Math.round(h.temp)}°</p>
              {h.precipProb > 0 && (
                <p className="hourly-precip">💧 {h.precipProb}%</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

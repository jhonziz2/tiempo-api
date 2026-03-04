import { Droplets, Wind } from 'lucide-react';
import { getWeatherIcon, getWeatherDescription, formatDay } from '../services/weatherApi';

export default function DailyForecast({ weather }) {
  const { daily } = weather;

  const days = daily.time.map((t, i) => ({
    date: t,
    code: daily.weather_code[i],
    maxTemp: daily.temperature_2m_max[i],
    minTemp: daily.temperature_2m_min[i],
    precip: daily.precipitation_sum[i],
    windMax: daily.wind_speed_10m_max[i],
    uv: daily.uv_index_max[i],
  }));

  // Overall temp range for relative bar widths
  const globalMax = Math.max(...days.map((d) => d.maxTemp));
  const globalMin = Math.min(...days.map((d) => d.minTemp));
  const range = globalMax - globalMin || 1;

  return (
    <div className="forecast-section">
      <h2 className="section-title">Pronóstico 7 días</h2>
      <div className="daily-list">
        {days.map((day, i) => {
          const dayName = i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : formatDay(day.date);
          const barLeft = ((day.minTemp - globalMin) / range) * 100;
          const barWidth = ((day.maxTemp - day.minTemp) / range) * 100;

          return (
            <div key={day.date} className={`daily-row ${i === 0 ? 'daily-row--today' : ''}`}>
              <div className="daily-day">{dayName}</div>
              <div className="daily-icon">{getWeatherIcon(day.code)}</div>
              <div className="daily-desc">{getWeatherDescription(day.code)}</div>
              <div className="daily-bar-wrap">
                <span className="daily-min">{Math.round(day.minTemp)}°</span>
                <div className="daily-bar-track">
                  <div
                    className="daily-bar-fill"
                    style={{ left: `${barLeft}%`, width: `${Math.max(barWidth, 4)}%` }}
                  />
                </div>
                <span className="daily-max">{Math.round(day.maxTemp)}°</span>
              </div>
              <div className="daily-extras">
                {day.precip > 0 && (
                  <span className="daily-extra">
                    <Droplets size={12} /> {day.precip.toFixed(1)}mm
                  </span>
                )}
                <span className="daily-extra">
                  <Wind size={12} /> {Math.round(day.windMax)}km/h
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

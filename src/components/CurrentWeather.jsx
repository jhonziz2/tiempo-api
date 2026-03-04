import {
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Gauge,
  Sun,
  Sunrise,
  Sunset,
  MapPin,
} from 'lucide-react';
import {
  getWeatherDescription,
  getWeatherIcon,
  getWindDirection,
  formatTime,
} from '../services/weatherApi';

export default function CurrentWeather({ city, weather }) {
  const c = weather.current;
  const daily = weather.daily;
  const code = c.weather_code;
  const isDay = true; // open-meteo provides is_day optionally; default to day

  const todayIdx = 0;
  const maxTemp = daily.temperature_2m_max[todayIdx];
  const minTemp = daily.temperature_2m_min[todayIdx];
  const sunrise = daily.sunrise[todayIdx];
  const sunset = daily.sunset[todayIdx];
  const uvMax = daily.uv_index_max[todayIdx];
  const precipSum = daily.precipitation_sum[todayIdx];

  return (
    <div className="current-weather">
      {/* City Header */}
      <div className="city-header">
        <div className="city-location">
          <MapPin size={16} />
          <span>{city.name}</span>
          {city.admin1 && <span className="city-region">, {city.admin1}</span>}
          <span className="city-country"> {city.country}</span>
        </div>
        <p className="weather-date">{getFormattedDate()}</p>
      </div>

      {/* Main Temp Block */}
      <div className="main-temp-block">
        <div className="weather-icon-large">{getWeatherIcon(code, isDay)}</div>
        <div className="temp-info">
          <div className="temperature-main">
            {Math.round(c.temperature_2m)}
            <span className="temp-unit">°C</span>
          </div>
          <div className="feels-like">
            Sensación térmica: {Math.round(c.apparent_temperature)}°C
          </div>
          <div className="weather-desc">{getWeatherDescription(code)}</div>
        </div>
        <div className="temp-range">
          <div className="temp-max">
            <Thermometer size={14} className="icon-red" />
            <span>{Math.round(maxTemp)}°</span>
            <small>Máx</small>
          </div>
          <div className="temp-min">
            <Thermometer size={14} className="icon-blue" />
            <span>{Math.round(minTemp)}°</span>
            <small>Mín</small>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <StatCard
          icon={<Droplets size={20} className="icon-blue" />}
          label="Humedad"
          value={`${c.relative_humidity_2m}%`}
          sub={getHumidityLabel(c.relative_humidity_2m)}
        />
        <StatCard
          icon={<Wind size={20} className="icon-teal" />}
          label="Viento"
          value={`${Math.round(c.wind_speed_10m)} km/h`}
          sub={getWindDirection(c.wind_direction_10m)}
        />
        <StatCard
          icon={<Eye size={20} className="icon-purple" />}
          label="Visibilidad"
          value={formatVisibility(c.visibility)}
          sub={getVisibilityLabel(c.visibility)}
        />
        <StatCard
          icon={<Gauge size={20} className="icon-orange" />}
          label="Presión"
          value={`${Math.round(c.surface_pressure)} hPa`}
          sub={getPressureLabel(c.surface_pressure)}
        />
        <StatCard
          icon={<Sun size={20} className="icon-yellow" />}
          label="Índice UV"
          value={uvMax?.toFixed(1) ?? '—'}
          sub={getUVLabel(uvMax)}
        />
        <StatCard
          icon={<Droplets size={20} className="icon-blue" />}
          label="Precipitación"
          value={`${precipSum?.toFixed(1) ?? 0} mm`}
          sub="Hoy"
        />
      </div>

      {/* Sun times */}
      <div className="sun-times">
        <div className="sun-item">
          <Sunrise size={18} className="icon-yellow" />
          <div>
            <small>Amanecer</small>
            <p>{formatTime(sunrise)}</p>
          </div>
        </div>
        <div className="sun-divider" />
        <div className="sun-item">
          <Sunset size={18} className="icon-orange" />
          <div>
            <small>Atardecer</small>
            <p>{formatTime(sunset)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
        {sub && <p className="stat-sub">{sub}</p>}
      </div>
    </div>
  );
}

function getFormattedDate() {
  return new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function getHumidityLabel(h) {
  if (h < 30) return 'Muy seco';
  if (h < 50) return 'Confortable';
  if (h < 70) return 'Húmedo';
  return 'Muy húmedo';
}

function formatVisibility(v) {
  if (v === undefined || v === null) return '—';
  return v >= 1000 ? `${(v / 1000).toFixed(1)} km` : `${v} m`;
}

function getVisibilityLabel(v) {
  if (v === undefined || v === null) return '';
  if (v >= 10000) return 'Excelente';
  if (v >= 5000) return 'Buena';
  if (v >= 1000) return 'Moderada';
  return 'Reducida';
}

function getPressureLabel(p) {
  if (p > 1020) return 'Alta presión';
  if (p < 1000) return 'Baja presión';
  return 'Normal';
}

function getUVLabel(uv) {
  if (uv === undefined || uv === null) return '';
  if (uv <= 2) return 'Bajo';
  if (uv <= 5) return 'Moderado';
  if (uv <= 7) return 'Alto';
  if (uv <= 10) return 'Muy alto';
  return 'Extremo';
}

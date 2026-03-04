import { RefreshCw, AlertCircle } from 'lucide-react';
import { useWeather } from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import './App.css';

export default function App() {
  const { city, weather, loading, error, loadWeather } = useWeather();

  function getBackground(code) {
    if (!code && code !== 0) return 'bg-default';
    if (code === 0 || code === 1) return 'bg-clear';
    if (code <= 3) return 'bg-cloudy';
    if (code <= 48) return 'bg-fog';
    if (code <= 67) return 'bg-rain';
    if (code <= 77) return 'bg-snow';
    return 'bg-storm';
  }

  const bgClass = weather ? getBackground(weather.current.weather_code) : 'bg-default';

  return (
    <div className={`app ${bgClass}`}>
      <div className="app-overlay" />

      <div className="app-content">
        {/* Header */}
        <header className="app-header">
          <div className="logo">
            <span className="logo-icon">🌤️</span>
            <span className="logo-text">ClimaApp</span>
          </div>
          <SearchBar onSelectCity={loadWeather} />
          {weather && (
            <button
              className="refresh-btn"
              onClick={() => loadWeather(city)}
              disabled={loading}
              aria-label="Actualizar"
            >
              <RefreshCw size={18} className={loading ? 'spinning' : ''} />
            </button>
          )}
        </header>

        {/* Main */}
        <main className="app-main">
          {loading && (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Cargando datos del clima...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-state">
              <AlertCircle size={32} />
              <p>{error}</p>
              <button onClick={() => loadWeather(city)} className="retry-btn">
                Reintentar
              </button>
            </div>
          )}

          {weather && !loading && !error && (
            <>
              <CurrentWeather city={city} weather={weather} />
              <div className="forecasts-row">
                <HourlyForecast weather={weather} />
                <DailyForecast weather={weather} />
              </div>
            </>
          )}
        </main>

        <footer className="app-footer">
          <p>
            Datos proporcionados por{' '}
            <a href="https://open-meteo.com" target="_blank" rel="noreferrer">
              Open-Meteo
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

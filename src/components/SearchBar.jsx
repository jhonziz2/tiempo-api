import { useRef, useEffect } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';
import { useCitySearch } from '../hooks/useWeather';

export default function SearchBar({ onSelectCity }) {
  const { query, setQuery, results, searching, clearResults } = useCitySearch();
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !inputRef.current.contains(e.target)
      ) {
        clearResults();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [clearResults]);

  function handleSelect(city) {
    setQuery('');
    clearResults();
    onSelectCity(city);
  }

  function handleClear() {
    setQuery('');
    clearResults();
    inputRef.current?.focus();
  }

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <Search size={18} className="search-icon" />
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Buscar ciudad..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
        {searching && <Loader2 size={16} className="search-spinner" />}
        {query && !searching && (
          <button className="search-clear-btn" onClick={handleClear} aria-label="Limpiar">
            <X size={16} />
          </button>
        )}
      </div>

      {results.length > 0 && (
        <ul ref={dropdownRef} className="search-dropdown">
          {results.map((city) => (
            <li key={`${city.id}-${city.latitude}`} className="search-dropdown-item">
              <button onClick={() => handleSelect(city)}>
                <MapPin size={14} className="dropdown-pin" />
                <span className="dropdown-city-name">{city.name}</span>
                <span className="dropdown-city-info">
                  {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

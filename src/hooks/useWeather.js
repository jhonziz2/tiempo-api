import { useState, useEffect, useCallback } from 'react';
import { fetchWeather, searchCities } from '../services/weatherApi';

const DEFAULT_CITY = {
  name: 'Quito',
  country: 'EC',
  latitude: -0.1807,
  longitude: -78.4678,
  admin1: 'Pichincha',
};

export function useWeather() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadWeather = useCallback(async (selectedCity) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(selectedCity.latitude, selectedCity.longitude);
      setWeather(data);
      setCity(selectedCity);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(DEFAULT_CITY);
  }, [loadWeather]);

  return { city, weather, loading, error, loadWeather };
}

export function useCitySearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const cities = await searchCities(query);
        setResults(cities);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [query]);

  return { query, setQuery, results, searching, clearResults: () => setResults([]) };
}

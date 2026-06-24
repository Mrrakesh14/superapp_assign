import React, { useState, useEffect } from 'react';
import { fetchCurrentWeather, fetchWeatherByCoords } from '../services/apiServices';
import './WeatherWidget.css';

const WEATHER_ICONS = {
  Clear: '☀️', Clouds: '☁️', Rain: '🌧️', Drizzle: '🌦️',
  Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Fog: '🌫️',
  Haze: '🌫️', Smoke: '🌫️', Dust: '🌪️', Sand: '🌪️',
  Ash: '🌋', Squall: '💨', Tornado: '🌪️',
};

const DEFAULT_CITIES = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney'];

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [searchCity, setSearchCity] = useState('');

  const loadWeather = async (city) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchCurrentWeather(city);
      setWeather(data);
    } catch {
      setError('Could not fetch weather. Check your API key or city name.');
      // Show mock data for demo
      setWeather({
        name: city,
        sys: { country: 'XX' },
        main: { temp: 22, feels_like: 21, humidity: 60, pressure: 1013 },
        weather: [{ main: 'Clear', description: 'clear sky' }],
        wind: { speed: 3.5 },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Try geolocation first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          setLoading(true);
          try {
            const data = await fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
            setWeather(data);
          } catch {
            loadWeather('London');
          } finally {
            setLoading(false);
          }
        },
        () => loadWeather('London'),
        { timeout: 5000 }
      );
    } else {
      loadWeather('London');
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (cityInput.trim()) {
      loadWeather(cityInput.trim());
      setCityInput('');
    }
  };

  const icon = weather ? WEATHER_ICONS[weather.weather?.[0]?.main] || '🌡️' : '🌡️';

  return (
    <div className="card weather-widget">
      <div className="widget-header">
        <span className="widget-title">Weather</span>
        <form className="city-search-form" onSubmit={handleSearch}>
          <input
            className="city-search-input"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Search city…"
          />
          <button type="submit" className="city-search-btn">→</button>
        </form>
      </div>

      {loading ? (
        <div className="widget-loading"><div className="spinner" /></div>
      ) : (
        <div className="weather-body">
          {error && <p className="weather-api-note">{error}</p>}
          <div className="weather-main">
            <div className="weather-icon-large">{icon}</div>
            <div className="weather-temp-block">
              <div className="weather-temp">{Math.round(weather.main.temp)}°C</div>
              <div className="weather-feels">Feels like {Math.round(weather.main.feels_like)}°C</div>
              <div className="weather-desc">{weather.weather[0].description}</div>
            </div>
          </div>
          <div className="weather-location">
            📍 {weather.name}{weather.sys?.country ? `, ${weather.sys.country}` : ''}
          </div>
          <div className="weather-stats">
            <div className="weather-stat">
              <span className="stat-label">Humidity</span>
              <span className="stat-val">{weather.main.humidity}%</span>
            </div>
            <div className="weather-stat">
              <span className="stat-label">Pressure</span>
              <span className="stat-val">{weather.main.pressure} hPa</span>
            </div>
            <div className="weather-stat">
              <span className="stat-label">Wind</span>
              <span className="stat-val">{weather.wind.speed} m/s</span>
            </div>
          </div>
          <div className="city-shortcuts">
            {DEFAULT_CITIES.map((c) => (
              <button key={c} className="city-chip" onClick={() => loadWeather(c)}>{c}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;

import axios from 'axios';

// ── API Keys ──────────────────────────────────────────────────────────────────
// Replace these with your actual API keys
export const API_KEYS = {
  weather: import.meta.env.VITE_WEATHER_API_KEY || 'YOUR_OPENWEATHERMAP_API_KEY',
  news: import.meta.env.VITE_NEWS_API_KEY || 'YOUR_NEWS_API_KEY',
  movies: import.meta.env.VITE_MOVIES_API_KEY || 'YOUR_OMDB_API_KEY',
};

// ── Axios Clients ─────────────────────────────────────────────────────────────
const weatherClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
});

const newsClient = axios.create({
  baseURL: 'https://newsapi.org/v2',
});

const movieClient = axios.create({
  baseURL: 'https://www.omdbapi.com',
});

// ── Weather ───────────────────────────────────────────────────────────────────
export const fetchCurrentWeather = async (city = 'London') => {
  try {
    const res = await weatherClient.get(
      `/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEYS.weather}`
    );
    return res.data;
  } catch (err) {
    console.error('Weather fetch failed:', err);
    throw err;
  }
};

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const res = await weatherClient.get(
      `/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEYS.weather}`
    );
    return res.data;
  } catch (err) {
    console.error('Weather by coords failed:', err);
    throw err;
  }
};

// ── News ──────────────────────────────────────────────────────────────────────
export const fetchTopHeadlines = async (category = 'general') => {
  try {
    const res = await newsClient.get(
      `/top-headlines?category=${category}&language=en&pageSize=10&apiKey=${API_KEYS.news}`
    );
    return res.data.articles || [];
  } catch (err) {
    console.error('News fetch failed:', err);
    throw err;
  }
};

// ── Movies ────────────────────────────────────────────────────────────────────
export const searchMoviesByQuery = async (query) => {
  try {
    const res = await movieClient.get(
      `/?s=${encodeURIComponent(query)}&type=movie&apikey=${API_KEYS.movies}`
    );
    return res.data.Search || [];
  } catch (err) {
    console.error('Movie search failed:', err);
    throw err;
  }
};

export const fetchMovieDetails = async (imdbID) => {
  try {
    const res = await movieClient.get(
      `/?i=${imdbID}&plot=full&apikey=${API_KEYS.movies}`
    );
    return res.data;
  } catch (err) {
    console.error('Movie detail fetch failed:', err);
    throw err;
  }
};

// ── Genre → search query mapping ──────────────────────────────────────────────
export const GENRE_QUERIES = {
  Action: 'action',
  Comedy: 'comedy',
  Drama: 'drama',
  Music: 'music',
  Sports: 'sports',
  Thriller: 'thriller',
  Fantasy: 'fantasy',
  Romance: 'romance',
};

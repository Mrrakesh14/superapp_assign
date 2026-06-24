import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { searchMoviesByQuery, GENRE_QUERIES } from '../services/apiServices';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import './Movies.css';

const Movies = () => {
  const { categories, resetStore } = useStore();
  const [moviesByCategory, setMoviesByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [activeCategory, setActiveCategory] = useState(categories[0] || '');

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const results = {};
      for (const cat of categories) {
        try {
          const query = GENRE_QUERIES[cat] || cat.toLowerCase();
          const movies = await searchMoviesByQuery(query);
          results[cat] = movies.slice(0, 8);
        } catch {
          results[cat] = [];
        }
      }
      setMoviesByCategory(results);
      setLoading(false);
    };
    if (categories.length > 0) fetchAll();
  }, [categories]);

  return (
    <div className="movies-page fade-in">
      <header className="dashboard-header">
        <div className="dashboard-header-inner">
          <div className="header-brand">
            <div className="brand-logo">S</div>
            <span>Super App</span>
          </div>
          <nav className="dashboard-nav">
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <Link to="/movies" className="nav-link active">Entertainment</Link>
          </nav>
          <button className="btn btn-ghost header-logout" onClick={resetStore}>Sign out</button>
        </div>
      </header>

      <main className="movies-main">
        <div className="movies-title-block">
          <h1>Entertainment</h1>
          <p>Movies picked based on your interests.</p>
        </div>

        <div className="movies-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`movies-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="movies-loading">
            <div className="spinner" />
            <p>Fetching movies…</p>
          </div>
        ) : (
          <div className="movies-sections">
            {categories.map((cat) => (
              <section
                key={cat}
                id={`cat-${cat}`}
                className={`movies-section ${activeCategory === cat ? 'active-section' : ''}`}
              >
                <h2 className="section-title">
                  <span className="section-title-accent">{cat}</span> Films
                </h2>
                {moviesByCategory[cat]?.length > 0 ? (
                  <div className="movies-grid">
                    {moviesByCategory[cat].map((movie) => (
                      <MovieCard
                        key={movie.imdbID || movie.Title}
                        movie={movie}
                        onClick={() => setSelectedMovie(movie)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="movies-empty">
                    <p>No movies found for {cat}. Check your OMDB API key.</p>
                  </div>
                )}
              </section>
            ))}
          </div>
        )}
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
};

export default Movies;

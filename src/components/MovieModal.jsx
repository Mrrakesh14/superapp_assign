import React, { useState, useEffect } from 'react';
import { fetchMovieDetails } from '../services/apiServices';
import './MovieModal.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='420' viewBox='0 0 300 420'%3E%3Crect width='300' height='420' fill='%231a1a26'/%3E%3Ctext x='150' y='200' text-anchor='middle' fill='%235a5a72' font-size='64'%3E🎬%3C/text%3E%3C/svg%3E";

const MetaTag = ({ label, value }) => {
  if (!value || value === 'N/A') return null;
  return (
    <div className="meta-tag">
      <span className="meta-label">{label}</span>
      <span className="meta-value">{value}</span>
    </div>
  );
};

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (movie.imdbID) {
          const data = await fetchMovieDetails(movie.imdbID);
          setDetails(data);
        }
      } catch {
        setDetails(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [movie.imdbID]);

  const info = details || movie;
  const poster = info.Poster && info.Poster !== 'N/A' ? info.Poster : PLACEHOLDER;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container fade-in">
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">✕</button>

        {loading ? (
          <div className="modal-loading"><div className="spinner" /></div>
        ) : (
          <div className="modal-body">
            <div className="modal-poster-col">
              <img
                src={poster}
                alt={info.Title}
                className="modal-poster"
                onError={(e) => { e.target.src = PLACEHOLDER; }}
              />
              {info.imdbRating && info.imdbRating !== 'N/A' && (
                <div className="modal-rating">
                  <span className="rating-star">★</span>
                  <span className="rating-val">{info.imdbRating}</span>
                  <span className="rating-max">/10</span>
                </div>
              )}
            </div>

            <div className="modal-info-col">
              <h2 className="modal-title">{info.Title}</h2>
              <p className="modal-year-type">
                {info.Year}{info.Type ? ` · ${info.Type}` : ''}
              </p>

              <div className="modal-meta-grid">
                <MetaTag label="Genre" value={info.Genre} />
                <MetaTag label="Runtime" value={info.Runtime} />
                <MetaTag label="Director" value={info.Director} />
                <MetaTag label="Language" value={info.Language} />
                <MetaTag label="Country" value={info.Country} />
                <MetaTag label="Rated" value={info.Rated} />
              </div>

              {info.Plot && info.Plot !== 'N/A' && (
                <div className="modal-plot">
                  <p className="plot-label">Plot</p>
                  <p className="plot-text">{info.Plot}</p>
                </div>
              )}

              {info.Actors && info.Actors !== 'N/A' && (
                <div className="modal-cast">
                  <p className="cast-label">Cast</p>
                  <div className="cast-chips">
                    {info.Actors.split(',').map((a) => (
                      <span key={a} className="cast-chip">{a.trim()}</span>
                    ))}
                  </div>
                </div>
              )}

              {info.Awards && info.Awards !== 'N/A' && (
                <div className="modal-awards">
                  <span className="awards-icon">🏆</span>
                  <span className="awards-text">{info.Awards}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;

import React from 'react';
import './MovieCard.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='280' viewBox='0 0 200 280'%3E%3Crect width='200' height='280' fill='%231a1a26'/%3E%3Ctext x='100' y='130' text-anchor='middle' fill='%235a5a72' font-size='48'%3E🎬%3C/text%3E%3Ctext x='100' y='170' text-anchor='middle' fill='%235a5a72' font-size='12'%3ENo Image%3C/text%3E%3C/svg%3E";

const MovieCard = ({ movie, onClick }) => {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER;

  return (
    <button className="movie-card" onClick={onClick} type="button">
      <div className="movie-poster-wrap">
        <img
          src={poster}
          alt={movie.Title}
          className="movie-poster"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
          loading="lazy"
        />
        <div className="movie-overlay">
          <span className="movie-overlay-text">View Details</span>
        </div>
      </div>
      <div className="movie-info">
        <p className="movie-title" title={movie.Title}>{movie.Title}</p>
        <p className="movie-year">{movie.Year}</p>
      </div>
    </button>
  );
};

export default MovieCard;

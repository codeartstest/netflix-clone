import React, { useState } from 'react';
import '../styles/MovieCard.css';

function MovieCard({ movie }) {
  const [hovered, setHovered] = useState(false);

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w300${movie.backdrop_path}`
    : null;

  return (
    <div
      className={`movie-card ${hovered ? 'movie-card-hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="movie-card-poster">
        {imageUrl ? (
          <img src={imageUrl} alt={movie.title || movie.name} loading="lazy" />
        ) : (
          <div className="movie-card-placeholder">
            <span>{movie.title || movie.name}</span>
          </div>
        )}
      </div>
      {hovered && (
        <div className="movie-card-expanded">
          <div className="movie-card-expanded-backdrop">
            {backdropUrl ? (
              <img src={backdropUrl} alt={movie.title || movie.name} />
            ) : (
              <div className="movie-card-placeholder">
                <span>{movie.title || movie.name}</span>
              </div>
            )}
          </div>
          <div className="movie-card-info">
            <div className="movie-card-actions">
              <button className="card-action-btn play-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <button className="card-action-btn add-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <button className="card-action-btn thumbs-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                </svg>
              </button>
              <button className="card-action-btn expand-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
            <h3 className="movie-card-title">{movie.title || movie.name}</h3>
            <div className="movie-card-meta">
              {movie.vote_average && (
                <span className="meta-rating">{Math.round(movie.vote_average * 10)}% Match</span>
              )}
              {movie.release_date && (
                <span className="meta-year">{movie.release_date.split('-')[0]}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieCard;
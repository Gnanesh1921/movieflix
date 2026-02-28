import React from 'react';

const MovieCard = ({ movie, isLarge = false }) => {
  if (!movie) return null;

  const {
    Poster,
    Title,
    Year,
    imdbRating,
    Runtime,
    Genre,
    Plot,
    imdbID,
  } = movie;

  return (
    <div className={`movie-card ${isLarge ? 'movie-card--large' : ''}`}>
      <div className="movie-card__wrapper">
        {Poster && Poster !== 'N/A' ? (
          <img
            className={`movie-card__image ${isLarge ? 'movie-card__image--large' : ''}`}
            src={Poster}
            alt={Title}
            loading="lazy"
          />
        ) : (
          <div className={`movie-card__placeholder ${isLarge ? 'movie-card__placeholder--large' : ''}`}>
            <span>No Image</span>
          </div>
        )}
        <div className="movie-card__hover-info">
          <h3 className="movie-card__title">{Title}</h3>
          <p className="movie-card__year">{Year}</p>
          {imdbRating && (
            <div className="movie-card__rating">
              ⭐ {imdbRating}/10
            </div>
          )}
          {Runtime && (
            <p className="movie-card__runtime">{Runtime}</p>
          )}
          {Genre && (
            <p className="movie-card__genre">{Genre}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
import React, { useState, useEffect } from 'react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, fetchFunction, isLarge = false }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const result = await fetchFunction();
        if (result.success) {
          setMovies(result.data);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [fetchFunction]);

  if (loading) {
    return (
      <section className="movie-row">
        <h2 className="movie-row__title">{title}</h2>
        <div className="movie-row__loading">
          Loading...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="movie-row">
        <h2 className="movie-row__title">{title}</h2>
        <div className="movie-row__error">
          Error loading movies: {error}
        </div>
      </section>
    );
  }

  return (
    <section className="movie-row">
      <h2 className="movie-row__title">{title}</h2>
      <div className="movie-row__container">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="movie-row__item">
            <MovieCard movie={movie} isLarge={isLarge} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MovieRow;
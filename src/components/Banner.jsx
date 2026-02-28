import React, { useState, useEffect } from 'react';
import OMDBService from '../services/omdbService';

const Banner = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBannerMovie = async () => {
      try {
        setLoading(true);
        // Try to get a popular movie for the banner
        const result = await OMDBService.getPopularMovies();
        if (result.success && result.data.length > 0) {
          // Pick a random popular movie
          const randomIndex = Math.floor(Math.random() * Math.min(result.data.length, 5));
          const selectedMovie = result.data[randomIndex];
          
          // Get detailed info for the banner movie
          const detailsResult = await OMDBService.getMovieDetails(selectedMovie.imdbID);
          if (detailsResult.success) {
            setMovie(detailsResult.data);
          } else {
            // Fallback to the search result if detailed info fails
            setMovie(selectedMovie);
          }
        }
      } catch (error) {
        console.error('Error fetching banner movie:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBannerMovie();
  }, []);

  if (loading || !movie) {
    return (
      <header className="banner banner--loading">
        <div className="banner__contents">
          <h1 className="banner__title">Loading Movies...</h1>
        </div>
      </header>
    );
  }

  const {
    Title,
    Plot,
    Poster,
    imdbRating,
    Year,
    Runtime,
    Genre
  } = movie;

  // Format the genre string (e.g., "Action, Adventure, Sci-Fi" -> "Action | Adventure | Sci-Fi")
  const formattedGenre = Genre ? Genre.replace(/,/g, ' | ') : '';

  return (
    <header
      className="banner"
      style={{
        backgroundImage: Poster && Poster !== 'N/A' 
          ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${Poster})`
          : 'linear-gradient(to bottom, #333, #000)',
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {Title}
        </h1>
        <div className="banner__buttons">
          <button className="banner__button banner__button--primary">
            <span>▶</span> Play
          </button>
          <button className="banner__button banner__button--secondary">
            <span>ⓘ</span> More Info
          </button>
        </div>
        <p className="banner__description">
          {Plot?.length > 200
            ? Plot.slice(0, 197) + '...'
            : Plot}
        </p>
        <div className="banner__meta">
          {Year && <span>{Year}</span>}
          {imdbRating && <span>⭐ {imdbRating}/10</span>}
          {Runtime && <span>{Runtime}</span>}
          {formattedGenre && <span>{formattedGenre}</span>}
        </div>
      </div>
      <div className="banner__fadeBottom" />
    </header>
  );
};

export default Banner;
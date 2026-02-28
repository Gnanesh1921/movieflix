import './App.css';
import { useState, useEffect } from 'react';
import OMDBService from './services/omdbService';
import Banner from './components/Banner';
import MovieRow from './components/MovieRow';

function NavBar() {
  return (
    <nav className="nav">
      <div className="nav__logo">MOVIEFLIX</div>
      <ul className="nav__links">
        <li>Home</li>
        <li>TV Shows</li>
        <li>Movies</li>
        <li>New & Popular</li>
        <li>My List</li>
      </ul>
      <div className="nav__actions">
        <span className="nav__icon">🔍</span>
        <span className="nav__icon">👤</span>
      </div>
    </nav>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define movie categories
  const movieCategories = [
    {
      title: "Trending Now",
      fetchFunction: OMDBService.getTrendingMovies,
      isLarge: true
    },
    {
      title: "Top Rated",
      fetchFunction: OMDBService.getTopRatedMovies,
      isLarge: false
    },
    {
      title: "Action Movies",
      fetchFunction: () => OMDBService.getMoviesByGenre('action'),
      isLarge: false
    },
    {
      title: "Comedy Movies",
      fetchFunction: () => OMDBService.getMoviesByGenre('comedy'),
      isLarge: false
    },
    {
      title: "Horror Movies",
      fetchFunction: () => OMDBService.getMoviesByGenre('horror'),
      isLarge: false
    },
    {
      title: "Romance Movies",
      fetchFunction: () => OMDBService.getMoviesByGenre('romance'),
      isLarge: false
    },
    {
      title: "Drama Movies",
      fetchFunction: () => OMDBService.getMoviesByGenre('drama'),
      isLarge: false
    },
    {
      title: "Thriller Movies",
      fetchFunction: () => OMDBService.getMoviesByGenre('thriller'),
      isLarge: false
    }
  ];

  useEffect(() => {
    // Test the OMDB service on initial load
    const testConnection = async () => {
      try {
        setLoading(true);
        const result = await OMDBService.getPopularMovies();
        if (result.success) {
          console.log("OMDB connection successful");
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    testConnection();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <nav className="nav">
          <div className="nav__logo">MOVIEFLIX</div>
        </nav>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#111' }}>
          <h1>Loading Movies...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <nav className="nav">
          <div className="nav__logo">MOVIEFLIX</div>
        </nav>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#111' }}>
          <div>
            <h1>Error Loading Movies</h1>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <NavBar />
      <Banner />
      <main className="app__content">
        {movieCategories.map((category, index) => (
          <MovieRow
            key={index}
            title={category.title}
            fetchFunction={category.fetchFunction}
            isLarge={category.isLarge}
          />
        ))}
      </main>
    </div>
  );
}

export default App;

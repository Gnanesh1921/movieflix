import axios from 'axios';

const API_KEY = 'c9c59755';
const BASE_URL = 'https://www.omdbapi.com/';

// Create axios instance with default config
const omdbClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Add request interceptor for API key
omdbClient.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    apikey: API_KEY,
  };
  return config;
});

/**
 * OMDB Service - Provides methods to fetch movie data
 */
const OMDBService = {
  /**
   * Search movies by title
   * @param {string} query - Search query
   * @param {number} page - Page number (default: 1)
   * @returns {Promise} - Promise resolving to search results
   */
  searchMovies: async (query, page = 1) => {
    try {
      const response = await omdbClient.get('', {
        params: {
          s: query,
          page: page,
          type: 'movie',
        },
      });
      
      if (response.data.Response === 'True') {
        return {
          success: true,
          data: response.data.Search,
          totalResults: parseInt(response.data.totalResults),
        };
      } else {
        return {
          success: false,
          error: response.data.Error || 'No movies found',
        };
      }
    } catch (error) {
      console.error('Error searching movies:', error);
      return {
        success: false,
        error: error.response?.data?.Error || 'Failed to fetch movies',
      };
    }
  },

  /**
   * Get movie details by ID
   * @param {string} imdbID - IMDB ID of the movie
   * @returns {Promise} - Promise resolving to movie details
   */
  getMovieDetails: async (imdbID) => {
    try {
      const response = await omdbClient.get('', {
        params: {
          i: imdbID,
          plot: 'full',
        },
      });
      
      if (response.data.Response === 'True') {
        return {
          success: true,
          data: response.data,
        };
      } else {
        return {
          success: false,
          error: response.data.Error || 'Movie not found',
        };
      }
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return {
        success: false,
        error: error.response?.data?.Error || 'Failed to fetch movie details',
      };
    }
  },

  /**
   * Get popular movies (using search with popular terms)
   * @returns {Promise} - Promise resolving to popular movies
   */
  getPopularMovies: async () => {
    const popularSearches = ['avengers', 'batman', 'spider', 'star wars', 'lord of the rings'];
    const allMovies = [];
    
    try {
      for (const search of popularSearches) {
        const result = await OMDBService.searchMovies(search, 1);
        if (result.success) {
          allMovies.push(...result.data);
        }
      }
      
      // Remove duplicates and limit to 20 movies
      const uniqueMovies = Array.from(
        new Map(allMovies.map(movie => [movie.imdbID, movie])).values()
      ).slice(0, 20);
      
      return {
        success: true,
        data: uniqueMovies,
      };
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      return {
        success: false,
        error: 'Failed to fetch popular movies',
      };
    }
  },

  /**
   * Get trending movies (simulated with recent popular searches)
   * @returns {Promise} - Promise resolving to trending movies
   */
  getTrendingMovies: async () => {
    const trendingSearches = ['marvel', 'fast', 'furious', 'john wick', 'mission impossible'];
    const allMovies = [];
    
    try {
      for (const search of trendingSearches) {
        const result = await OMDBService.searchMovies(search, 1);
        if (result.success) {
          allMovies.push(...result.data);
        }
      }
      
      // Remove duplicates and limit to 15 movies
      const uniqueMovies = Array.from(
        new Map(allMovies.map(movie => [movie.imdbID, movie])).values()
      ).slice(0, 15);
      
      return {
        success: true,
        data: uniqueMovies,
      };
    } catch (error) {
      console.error('Error fetching trending movies:', error);
      return {
        success: false,
        error: 'Failed to fetch trending movies',
      };
    }
  },

  /**
   * Get top rated movies (using classic/award-winning searches)
   * @returns {Promise} - Promise resolving to top rated movies
   */
  getTopRatedMovies: async () => {
    const topRatedSearches = ['godfather', 'shawshank', 'pulp fiction', 'forrest gump', 'inception'];
    const allMovies = [];
    
    try {
      for (const search of topRatedSearches) {
        const result = await OMDBService.searchMovies(search, 1);
        if (result.success) {
          allMovies.push(...result.data);
        }
      }
      
      // Remove duplicates and limit to 15 movies
      const uniqueMovies = Array.from(
        new Map(allMovies.map(movie => [movie.imdbID, movie])).values()
      ).slice(0, 15);
      
      return {
        success: true,
        data: uniqueMovies,
      };
    } catch (error) {
      console.error('Error fetching top rated movies:', error);
      return {
        success: false,
        error: 'Failed to fetch top rated movies',
      };
    }
  },

  /**
   * Get movies by genre (simulated with genre-specific searches)
   * @param {string} genre - Genre to search for
   * @returns {Promise} - Promise resolving to genre movies
   */
  getMoviesByGenre: async (genre) => {
    const genreSearches = {
      action: ['action', 'avengers', 'fast'],
      comedy: ['comedy', 'funny', 'joke'],
      horror: ['horror', 'scary', 'ghost'],
      romance: ['romance', 'love', 'romantic'],
      thriller: ['thriller', 'suspense', 'mystery'],
      drama: ['drama', 'serious', 'intense'],
    };
    
    const searches = genreSearches[genre.toLowerCase()] || [genre];
    const allMovies = [];
    
    try {
      for (const search of searches) {
        const result = await OMDBService.searchMovies(search, 1);
        if (result.success) {
          allMovies.push(...result.data);
        }
      }
      
      // Remove duplicates and limit to 15 movies
      const uniqueMovies = Array.from(
        new Map(allMovies.map(movie => [movie.imdbID, movie])).values()
      ).slice(0, 15);
      
      return {
        success: true,
        data: uniqueMovies,
      };
    } catch (error) {
      console.error(`Error fetching ${genre} movies:`, error);
      return {
        success: false,
        error: `Failed to fetch ${genre} movies`,
      };
    }
  },
};

export default OMDBService;
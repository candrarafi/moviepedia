// src/lib/tmdb.ts

const TMDB_BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_READ_ACCESS_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN;

// Helper function untuk fetch dengan Bearer token
const fetchFromTMDB = async (endpoint: string) => {
  const url = `${TMDB_BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}api_key=${TMDB_API_KEY}`;
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    next: { revalidate: 3600 } // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  return response.json();
};

// Get Trending Movies
export const getTrendingMovies = async (timeWindow: 'day' | 'week' = 'day') => {
  return fetchFromTMDB(`/trending/movie/${timeWindow}`);
};

// Get Popular Movies
export const getPopularMovies = async (page: number = 1) => {
  return fetchFromTMDB(`/movie/popular?page=${page}`);
};

// Get Top Rated Movies
export const getTopRatedMovies = async (page: number = 1) => {
  return fetchFromTMDB(`/movie/top_rated?page=${page}`);
};

// Get Upcoming Movies
export const getUpcomingMovies = async (page: number = 1) => {
  return fetchFromTMDB(`/movie/upcoming?page=${page}`);
};

// Get Now Playing Movies
export const getNowPlayingMovies = async (page: number = 1) => {
  return fetchFromTMDB(`/movie/now_playing?page=${page}`);
};

// Get Movie Details
export const getMovieDetails = async (movieId: number) => {
  return fetchFromTMDB(`/movie/${movieId}?append_to_response=videos,credits,similar`);
};

// Search Movies
export const searchMovies = async (query: string, page: number = 1) => {
  return fetchFromTMDB(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
};

// Get Movie Genres
export const getGenres = async () => {
  return fetchFromTMDB('/genre/movie/list');
};

// Discover Movies by Genre
export const discoverMoviesByGenre = async (genreId: number, page: number = 1) => {
  return fetchFromTMDB(`/discover/movie?with_genres=${genreId}&page=${page}`);
};

// Discover Movies with Filters
export const discoverMovies = async (params: {
  genre?: number;
  year?: number;
  sortBy?: string;
  page?: number;
}) => {
  const { genre, year, sortBy = 'popularity.desc', page = 1 } = params;
  let endpoint = `/discover/movie?sort_by=${sortBy}&page=${page}`;
  
  if (genre) endpoint += `&with_genres=${genre}`;
  if (year) endpoint += `&primary_release_year=${year}`;
  
  return fetchFromTMDB(endpoint);
};

// Helper: Get image URL
export const getImageUrl = (path: string, size: string = 'original') => {
  if (!path) return '/placeholder-movie.jpg';
  return `${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL}/${size}${path}`;
};
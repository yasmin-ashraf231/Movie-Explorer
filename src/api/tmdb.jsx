import axios from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const getTrending = () => tmdbApi.get('/trending/movie/week');
export const getPopular = () => tmdbApi.get('/movie/popular');
export const getTopRated = () => tmdbApi.get('/movie/top_rated');
export const searchMovies = (query) => tmdbApi.get('/search/movie', { params: { query } });
export const getMovieDetails = (id) => tmdbApi.get(`/movie/${id}`, { params: { append_to_response: 'credits,videos,similar' } });

export const getImageUrl = (path, size = 'w500') => path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export default tmdbApi;
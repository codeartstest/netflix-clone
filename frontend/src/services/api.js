import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const movieService = {
  getTrending: () => api.get('/movies/trending'),
  getTopRated: () => api.get('/movies/top-rated'),
  getByGenre: (genreId) => api.get(`/movies/genre/${genreId}`),
  search: (query) => api.get(`/movies/search?q=${encodeURIComponent(query)}`),
  getDetails: (movieId) => api.get(`/movies/${movieId}`),
  getGenres: () => api.get('/genres'),
};

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getWatchlist: () => api.get('/users/watchlist'),
  addToWatchlist: (movieId) => api.post('/users/watchlist', { movieId }),
  removeFromWatchlist: (movieId) => api.delete(`/users/watchlist/${movieId}`),
};

export { api };
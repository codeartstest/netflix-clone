const express = require('express');
const router = express.Router();
const { getAllMovies, getMovieById, searchMovies } = require('../models/movieModel');

router.get('/', (req, res) => {
  const movies = getAllMovies();
  res.json(movies);
});

router.get('/search', (req, res) => {
  const { q } = req.query;
  if (!q || q.trim() === '') {
    return res.status(400).json({ error: 'Search query parameter "q" is required.' });
  }
  const results = searchMovies(q);
  res.json(results);
});

router.get('/:id', (req, res) => {
  const movie = getMovieById(req.params.id);
  if (!movie) {
    return res.status(404).json({ error: 'Movie not found.' });
  }
  res.json(movie);
});

module.exports = router;
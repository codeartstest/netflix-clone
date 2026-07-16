const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { findByEmail, createUser, verifyPassword, addFavorite, getFavorites, getSafeUser } = require('../models/userModel');
const { getMovieById } = require('../models/movieModel');
const authMiddleware = require('../middleware/auth');

router.post('/register',
  [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    const user = await createUser({ username, email, password });
    if (!user) {
      return res.status(409).json({ error: 'Email already registered.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res.status(201).json({ user, token });
  }
);

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = findByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const valid = await verifyPassword(user, password);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET || 'default_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );

  const { password: _, ...safeUser } = user;
  res.json({ user: safeUser, token });
});

router.get('/profile', authMiddleware, (req, res) => {
  const user = getSafeUser(req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }
  res.json(user);
});

router.post('/favorites', authMiddleware, (req, res) => {
  const { movieId } = req.body;
  if (!movieId) {
    return res.status(400).json({ error: 'movieId is required.' });
  }

  const movie = getMovieById(movieId);
  if (!movie) {
    return res.status(404).json({ error: 'Movie not found.' });
  }

  const user = addFavorite(req.user.id, movieId);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  res.json({ favorites: user.favorites });
});

router.get('/favorites', authMiddleware, (req, res) => {
  const favorites = getFavorites(req.user.id);
  if (favorites === null) {
    return res.status(404).json({ error: 'User not found.' });
  }
  res.json({ favorites });
});

module.exports = router;
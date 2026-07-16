const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

const users = [];

function findByEmail(email) {
  return users.find(u => u.email === email) || null;
}

function findById(id) {
  return users.find(u => u.id === id) || null;
}

async function createUser({ username, email, password }) {
  if (findByEmail(email)) {
    return null;
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = {
    id: uuidv4(),
    username,
    email,
    password: hashedPassword,
    favorites: [],
    createdAt: new Date().toISOString()
  };
  users.push(user);
  const { password: _, ...safeUser } = user;
  return safeUser;
}

async function verifyPassword(user, password) {
  const found = users.find(u => u.id === user.id);
  if (!found) return false;
  return bcrypt.compare(password, found.password);
}

function addFavorite(userId, movieId) {
  const user = users.find(u => u.id === userId);
  if (!user) return null;
  if (user.favorites.includes(movieId)) return user;
  user.favorites.push(movieId);
  const { password: _, ...safeUser } = user;
  return safeUser;
}

function getFavorites(userId) {
  const user = users.find(u => u.id === userId);
  if (!user) return null;
  return user.favorites;
}

function getSafeUser(id) {
  const user = findById(id);
  if (!user) return null;
  const { password: _, ...safeUser } = user;
  return safeUser;
}

module.exports = { findByEmail, findById, createUser, verifyPassword, addFavorite, getFavorites, getSafeUser };
const request = require('supertest');
const app = require('../app/server');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'test_secret';

function generateToken(userId, email) {
  return jwt.sign({ id: userId, email }, process.env.JWT_SECRET, { expiresIn: '1h' });
}

describe('Movie API', () => {
  test('GET /api/movies - should return all movies', async () => {
    const res = await request(app).get('/api/movies');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('id');
    expect(res.body[0]).toHaveProperty('title');
    expect(res.body[0]).toHaveProperty('genre');
  });

  test('GET /api/movies/:id - should return a single movie', async () => {
    const res = await request(app).get('/api/movies/1');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', '1');
    expect(res.body).toHaveProperty('title');
    expect(res.body).toHaveProperty('description');
  });

  test('GET /api/movies/:id - should return 404 for non-existent movie', async () => {
    const res = await request(app).get('/api/movies/999');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /api/movies/search?q= - should search movies by query', async () => {
    const res = await request(app).get('/api/movies/search?q=dark');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].title.toLowerCase()).toContain('dark');
  });

  test('GET /api/movies/search?q= - should search movies by genre', async () => {
    const res = await request(app).get('/api/movies/search?q=crime');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('GET /api/movies/search - should return 400 without query param', async () => {
    const res = await request(app).get('/api/movies/search');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /api/movies/search?q= - should return empty for no match', async () => {
    const res = await request(app).get('/api/movies/search?q=xyznonexistent');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });
});

describe('User API - Registration', () => {
  test('POST /api/users/register - should register a new user', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({ username: 'testuser', email: 'test@example.com', password: 'password123' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user).toHaveProperty('username', 'testuser');
    expect(res.body.user).toHaveProperty('email', 'test@example.com');
    expect(res.body.user).not.toHaveProperty('password');
  });

  test('POST /api/users/register - should reject duplicate email', async () => {
    await request(app)
      .post('/api/users/register')
      .send({ username: 'user1', email: 'dup@example.com', password: 'password123' });

    const res = await request(app)
      .post('/api/users/register')
      .send({ username: 'user2', email: 'dup@example.com', password: 'password456' });
    expect(res.status).toBe(409);
  });

  test('POST /api/users/register - should validate input', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({ username: '', email: 'invalid', password: '123' });
    expect(res.status).toBe(422);
    expect(res.body).toHaveProperty('errors');
  });
});

describe('User API - Login', () => {
  test('POST /api/users/login - should login with valid credentials', async () => {
    await request(app)
      .post('/api/users/register')
      .send({ username: 'loginuser', email: 'login@example.com', password: 'password123' });

    const res = await request(app)
      .post('/api/users/login')
      .send({ email: 'login@example.com', password: 'password123' });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('email', 'login@example.com');
    expect(res.body.user).not.toHaveProperty('password');
  });

  test('POST /api/users/login - should reject invalid password', async () => {
    await request(app)
      .post('/api/users/register')
      .send({ username: 'badpwuser', email: 'badpw@example.com', password: 'password123' });

    const res = await request(app)
      .post('/api/users/login')
      .send({ email: 'badpw@example.com', password: 'wrongpassword' });
    expect(res.status).toBe(401);
  });

  test('POST /api/users/login - should reject non-existent email', async () => {
    const res = await request(app)
      .post('/api/users/login')
      .send({ email: 'nonexistent@example.com', password: 'password123' });
    expect(res.status).toBe(401);
  });

  test('POST /api/users/login - should require email and password', async () => {
    const res = await request(app)
      .post('/api/users/login')
      .send({});
    expect(res.status).toBe(400);
  });
});

describe('User API - Profile', () => {
  test('GET /api/users/profile - should return profile with valid token', async () => {
    const regRes = await request(app)
      .post('/api/users/register')
      .send({ username: 'profileuser', email: 'profile@example.com', password: 'password123' });

    const res = await request(app)
      .get('/api/users/profile')
      .set('Authorization', `Bearer ${regRes.body.token}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('username', 'profileuser');
    expect(res.body).not.toHaveProperty('password');
  });

  test('GET /api/users/profile - should reject without token', async () => {
    const res = await request(app).get('/api/users/profile');
    expect(res.status).toBe(401);
  });

  test('GET /api/users/profile - should reject invalid token', async () => {
    const res = await request(app)
      .get('/api/users/profile')
      .set('Authorization', 'Bearer invalidtoken');
    expect(res.status).toBe(401);
  });
});

describe('User API - Favorites', () => {
  test('POST /api/users/favorites - should add movie to favorites', async () => {
    const regRes = await request(app)
      .post('/api/users/register')
      .send({ username: 'favuser', email: 'fav@example.com', password: 'password123' });

    const res = await request(app)
      .post('/api/users/favorites')
      .set('Authorization', `Bearer ${regRes.body.token}`)
      .send({ movieId: '1' });
    expect(res.status).toBe(200);
    expect(res.body.favorites).toContain('1');
  });

  test('POST /api/users/favorites - should reject without auth', async () => {
    const res = await request(app)
      .post('/api/users/favorites')
      .send({ movieId: '1' });
    expect(res.status).toBe(401);
  });

  test('POST /api/users/favorites - should reject missing movieId', async () => {
    const regRes = await request(app)
      .post('/api/users/register')
      .send({ username: 'favuser2', email: 'fav2@example.com', password: 'password123' });

    const res = await request(app)
      .post('/api/users/favorites')
      .set('Authorization', `Bearer ${regRes.body.token}`)
      .send({});
    expect(res.status).toBe(400);
  });

  test('POST /api/users/favorites - should reject non-existent movie', async () => {
    const regRes = await request(app)
      .post('/api/users/register')
      .send({ username: 'favuser3', email: 'fav3@example.com', password: 'password123' });

    const res = await request(app)
      .post('/api/users/favorites')
      .set('Authorization', `Bearer ${regRes.body.token}`)
      .send({ movieId: '999' });
    expect(res.status).toBe(404);
  });

  test('GET /api/users/favorites - should list favorites', async () => {
    const regRes = await request(app)
      .post('/api/users/register')
      .send({ username: 'favuser4', email: 'fav4@example.com', password: 'password123' });

    await request(app)
      .post('/api/users/favorites')
      .set('Authorization', `Bearer ${regRes.body.token}`)
      .send({ movieId: '2' });

    const res = await request(app)
      .get('/api/users/favorites')
      .set('Authorization', `Bearer ${regRes.body.token}`);
    expect(res.status).toBe(200);
    expect(res.body.favorites).toContain('2');
  });

  test('GET /api/users/favorites - should reject without auth', async () => {
    const res = await request(app).get('/api/users/favorites');
    expect(res.status).toBe(401);
  });
});
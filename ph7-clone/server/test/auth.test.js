const request = require('supertest');
const app = require('../index');
const db = require('../models');

describe('Auth Endpoints', () => {
  // Sync database before running tests
  beforeAll(async () => {
    await db.sequelize.sync({ force: true });
  });

  // Clean up database after each test
  afterEach(async () => {
    await db.User.destroy({ where: {} });
  });

  // Close db connection after all tests
  afterAll(async () => {
    await db.sequelize.close();
  });

  describe('POST /api/auth/signup', () => {
    it('should create a new user', async () => {
      const res = await request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123',
        });
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('message', 'User was registered successfully!');
    });

    it('should not create a user with a duplicate email', async () => {
      // First, create a user
      await request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123',
        });

      // Then, try to create another user with the same email
      const res = await request(app)
        .post('/api/auth/signup')
        .send({
          username: 'anotheruser',
          email: 'test@example.com',
          password: 'password456',
        });

      expect(res.statusCode).toEqual(500);
      expect(res.body).toHaveProperty('message');
    });
  });

  describe('POST /api/auth/signin', () => {
    beforeEach(async () => {
      // Create a user to sign in with
      await request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123',
        });
    });

    it('should sign in a user with correct credentials', async () => {
      const res = await request(app)
        .post('/api/auth/signin')
        .send({
          email: 'test@example.com',
          password: 'password123',
        });
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('accessToken');
    });

    it('should not sign in a user with incorrect password', async () => {
      const res = await request(app)
        .post('/api/auth/signin')
        .send({
          email: 'test@example.com',
          password: 'wrongpassword',
        });
      expect(res.statusCode).toEqual(401);
      expect(res.body).toHaveProperty('message', 'Invalid Password!');
    });

    it('should not sign in a non-existent user', async () => {
      const res = await request(app)
        .post('/api/auth/signin')
        .send({
          email: 'nouser@example.com',
          password: 'password123',
        });
      expect(res.statusCode).toEqual(404);
      expect(res.body).toHaveProperty('message', 'User Not found.');
    });
  });
});

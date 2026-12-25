const test = require('node:test');
const assert = require('node:assert/strict');

process.env.JWT_SECRET = 'educonnect-integration-test-secret-32-plus';
delete process.env.EDUCONNECT_ADMIN_EMAIL;
delete process.env.EDUCONNECT_ADMIN_PASSWORD;

const express = require('express');
const jwt = require('jsonwebtoken');
const authRoutes = require('../routes/authRoutes');

let server;
let baseUrl;

test.before(async () => {
  const app = express();
  app.use(express.json());
  app.use('/api/auth', authRoutes);
  server = app.listen(0);
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
});

async function request(path, options = {}) {
  return fetch(`${baseUrl}${path}`, {
    ...options,
    headers: { 'content-type': 'application/json', ...(options.headers || {}) }
  });
}

test('signup endpoint ignores caller-selected privileged roles and issues a student token', async () => {
  const email = `signup-${Date.now()}@example.test`;
  const response = await request('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ name: 'Test Student', email, password: 'test-password-123', role: 'admin' })
  });
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.user.role, 'student');
  assert.equal(jwt.verify(body.token, process.env.JWT_SECRET).role, 'student');
  assert.equal('passwordHash' in body.user, false);
});

test('signup rejects missing required fields', async () => {
  const response = await request('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ name: 'Incomplete User' })
  });
  assert.equal(response.status, 400);
});

test('signup rejects duplicate email addresses', async () => {
  const email = `duplicate-${Date.now()}@example.test`;
  const payload = { name: 'Student', email, password: 'test-password-123' };
  const first = await request('/api/auth/signup', { method: 'POST', body: JSON.stringify(payload) });
  const second = await request('/api/auth/signup', { method: 'POST', body: JSON.stringify(payload) });
  assert.equal(first.status, 201);
  assert.equal(second.status, 409);
});

test('signin rejects an incorrect password', async () => {
  const email = `signin-${Date.now()}@example.test`;
  await request('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ name: 'Student', email, password: 'correct-password-123' })
  });
  const response = await request('/api/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password: 'wrong-password' })
  });
  assert.equal(response.status, 401);
});

test('signin returns a verifiable token and check-token accepts it', async () => {
  const email = `token-${Date.now()}@example.test`;
  await request('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ name: 'Student', email, password: 'correct-password-123' })
  });
  const signin = await request('/api/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password: 'correct-password-123' })
  });
  const signinBody = await signin.json();
  assert.equal(signin.status, 200);
  assert.equal(jwt.verify(signinBody.token, process.env.JWT_SECRET).role, 'student');

  const check = await request('/api/auth/check-token', {
    headers: { authorization: `Bearer ${signinBody.token}` }
  });
  assert.equal(check.status, 200);
  assert.equal((await check.json()).valid, true);
});

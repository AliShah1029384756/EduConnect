const test = require('node:test');
const assert = require('node:assert/strict');
const { readAdminBootstrapConfig } = require('../utils/adminBootstrap');
const { getPublicSignupRole } = require('../utils/authPolicy');

test('public signup always assigns the student role', () => {
  assert.equal(getPublicSignupRole(), 'student');
  assert.equal(getPublicSignupRole('admin'), 'student');
  assert.equal(getPublicSignupRole('counselor'), 'student');
});

test('admin bootstrap is optional when neither setting is supplied', () => {
  assert.equal(readAdminBootstrapConfig({}), null);
});

test('admin bootstrap normalizes the email and returns configured credentials', () => {
  assert.deepEqual(
    readAdminBootstrapConfig({
      EDUCONNECT_ADMIN_EMAIL: '  ADMIN@EXAMPLE.COM ',
      EDUCONNECT_ADMIN_PASSWORD: 'a-long-test-password'
    }),
    { email: 'admin@example.com', password: 'a-long-test-password' }
  );
});

test('admin bootstrap rejects a partial configuration', () => {
  assert.throws(
    () => readAdminBootstrapConfig({ EDUCONNECT_ADMIN_EMAIL: 'admin@example.com' }),
    /Set both EDUCONNECT_ADMIN_EMAIL/
  );
  assert.throws(
    () => readAdminBootstrapConfig({ EDUCONNECT_ADMIN_PASSWORD: 'a-long-test-password' }),
    /Set both EDUCONNECT_ADMIN_EMAIL/
  );
});

test('admin bootstrap rejects passwords shorter than twelve characters', () => {
  assert.throws(
    () => readAdminBootstrapConfig({
      EDUCONNECT_ADMIN_EMAIL: 'admin@example.com',
      EDUCONNECT_ADMIN_PASSWORD: 'short'
    }),
    /at least 12 characters/
  );
});

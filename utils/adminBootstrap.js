/**
 * Read and validate optional first-administrator bootstrap configuration.
 * Returns null when bootstrap is not requested.
 */
function readAdminBootstrapConfig(env = process.env) {
  const email = String(env.EDUCONNECT_ADMIN_EMAIL || '').trim().toLowerCase();
  const password = env.EDUCONNECT_ADMIN_PASSWORD || '';

  if (!email && !password) return null;

  if (!email || password.length < 12) {
    throw new Error('Set both EDUCONNECT_ADMIN_EMAIL and EDUCONNECT_ADMIN_PASSWORD (at least 12 characters) to bootstrap an administrator.');
  }

  return { email, password };
}

module.exports = { readAdminBootstrapConfig };

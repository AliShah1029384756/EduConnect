/**
 * Public account creation must never accept a caller-selected privileged role.
 */
function getPublicSignupRole() {
  return 'student';
}

module.exports = { getPublicSignupRole };

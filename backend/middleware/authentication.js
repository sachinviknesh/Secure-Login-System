/**
 * Middleware: Check if user is authenticated
 */
function isAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  res.status(401).json({ error: 'Unauthorized: Please login first' });
}

/**
 * Middleware: Check if user has 2FA enabled
 */
function requires2FA(req, res, next) {
  if (req.session && req.session.twoFAVerified === true) {
    return next();
  }
  res.status(403).json({ error: 'Forbidden: 2FA verification required' });
}

/**
 * Middleware: CSRF Token validation
 */
function validateCSRFToken(req, res, next) {
  const token = req.body.csrfToken || req.headers['x-csrf-token'];
  const sessionToken = req.session.csrfToken;

  if (!token || token !== sessionToken) {
    return res.status(403).json({ error: 'Invalid CSRF token' });
  }

  next();
}

/**
 * Generate CSRF Token
 */
function generateCSRFToken() {
  const crypto = require('crypto');
  return crypto.randomBytes(32).toString('hex');
}

module.exports = {
  isAuthenticated,
  requires2FA,
  validateCSRFToken,
  generateCSRFToken
};

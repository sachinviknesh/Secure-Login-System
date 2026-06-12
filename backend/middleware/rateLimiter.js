const rateLimit = require('express-rate-limit');

// Rate limiter for login attempts
const loginLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 5, // 5 requests per windowMs
  message: 'Too many login attempts, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => process.env.NODE_ENV === 'development',
  keyGenerator: (req) => req.ip || req.connection.remoteAddress
});

// Rate limiter for registration
const registerLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutes
  max: 3, // 3 registrations per windowMs
  message: 'Too many accounts created, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => process.env.NODE_ENV === 'development',
  keyGenerator: (req) => req.ip || req.connection.remoteAddress
});

// Rate limiter for 2FA verification
const twoFALimiter = rateLimit({
  windowMs: 300000, // 5 minutes
  max: 5, // 5 attempts per windowMs
  message: 'Too many 2FA verification attempts, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => `${req.ip || req.connection.remoteAddress}-${req.session.userId}`
});

module.exports = {
  loginLimiter,
  registerLimiter,
  twoFALimiter
};

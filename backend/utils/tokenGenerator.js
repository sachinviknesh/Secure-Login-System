const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');

/**
 * Generate a secure session token
 */
function generateSessionToken() {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Generate a secure random token
 */
function generateRandomToken(length = 32) {
  return crypto.randomBytes(length).toString('hex');
}

/**
 * Generate UUID
 */
function generateUUID() {
  return uuidv4();
}

/**
 * Generate 2FA backup codes
 */
function generateBackupCodes(count = 10) {
  const codes = [];
  for (let i = 0; i < count; i++) {
    const code = crypto.randomBytes(3).toString('hex').toUpperCase();
    codes.push(`${code.slice(0, 4)}-${code.slice(4)}`);
  }
  return codes;
}

/**
 * Hash a token (for secure storage)
 */
function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

/**
 * Verify a token against its hash
 */
function verifyTokenHash(token, hash) {
  const tokenHash = hashToken(token);
  return tokenHash === hash;
}

module.exports = {
  generateSessionToken,
  generateRandomToken,
  generateUUID,
  generateBackupCodes,
  hashToken,
  verifyTokenHash
};

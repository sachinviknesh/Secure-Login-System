const argon2 = require('argon2');
const bcrypt = require('bcrypt');

const HASH_ALGORITHM = process.env.HASH_ALGORITHM || 'argon2';

// Argon2 configuration
const argon2Options = {
  memory: parseInt(process.env.ARGON2_MEMORY) || 65540,
  time: parseInt(process.env.ARGON2_TIME) || 3,
  parallelism: parseInt(process.env.ARGON2_PARALLELISM) || 4
};

// Bcrypt configuration
const bcryptRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;

/**
 * Hash a password using Argon2 or Bcrypt
 * @param {string} password - Plain text password
 * @returns {Promise<string>} - Hashed password
 */
async function hashPassword(password) {
  try {
    if (HASH_ALGORITHM === 'argon2') {
      return await argon2.hash(password, argon2Options);
    } else {
      return await bcrypt.hash(password, bcryptRounds);
    }
  } catch (error) {
    throw new Error(`Password hashing failed: ${error.message}`);
  }
}

/**
 * Verify a password against its hash
 * @param {string} password - Plain text password
 * @param {string} hash - Password hash
 * @returns {Promise<boolean>} - True if password matches
 */
async function verifyPassword(password, hash) {
  try {
    if (HASH_ALGORITHM === 'argon2') {
      return await argon2.verify(hash, password);
    } else {
      return await bcrypt.compare(password, hash);
    }
  } catch (error) {
    throw new Error(`Password verification failed: ${error.message}`);
  }
}

/**
 * Check if a hash needs to be rehashed (for migration or security updates)
 * @param {string} hash - Password hash
 * @returns {boolean} - True if hash should be updated
 */
function shouldRehash(hash) {
  if (HASH_ALGORITHM === 'argon2') {
    // Check if hash is using old parameters
    return !hash.startsWith('$argon2');
  } else {
    // Bcrypt uses $2a$, $2b$, $2x$, $2y$ prefixes
    return !hash.match(/^\$2[aby]\$/);
  }
}

module.exports = {
  hashPassword,
  verifyPassword,
  shouldRehash
};

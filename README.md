# Secure Login System

A comprehensive secure authentication system with hashed passwords, input validation, session management, and optional 2FA.

## Features

✅ **User Registration & Login** - Secure credential handling with bcrypt/Argon2 hashing
✅ **Input Validation** - Comprehensive validation to prevent attacks
✅ **SQL Injection Protection** - Parameterized queries and sanitization
✅ **Session Management** - Secure session handling with logout
✅ **Two-Factor Authentication (2FA)** - Optional TOTP-based 2FA
✅ **CSRF Protection** - Token-based CSRF protection
✅ **Rate Limiting** - Protection against brute force attacks

## Project Structure

```
secure-login-system/
├── backend/
│   ├── server.js
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   └── auth.js
│   ├── controllers/
│   │   └── authController.js
│   ├── models/
│   │   └── User.js
│   ├── middleware/
│   │   ├── validation.js
│   │   ├── authentication.js
│   │   └── rateLimiter.js
│   └── utils/
│       ├── passwordHash.js
│       └── tokenGenerator.js
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── auth.js
│       └── 2fa.js
├── .env.example
├── package.json
└── .gitignore
```

## Getting Started

### Prerequisites
- Node.js v14+
- PostgreSQL or MySQL
- npm or yarn

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and configure
3. Install dependencies: `npm install`
4. Set up database: `npm run db:init`
5. Start the server: `npm start`

## Security Best Practices Implemented

- **Password Hashing**: Argon2 for secure password storage
- **SQL Injection Prevention**: Parameterized queries
- **Input Validation**: Strict validation on all inputs
- **Session Security**: Secure, httpOnly cookies
- **CSRF Protection**: Token-based validation
- **Rate Limiting**: Brute force protection
- **2FA Support**: TOTP-based authentication
- **Environment Variables**: Sensitive data management

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/2fa/setup` - Enable 2FA
- `POST /api/auth/2fa/verify` - Verify 2FA code
- `GET /api/auth/profile` - Get user profile (protected)

## License

MIT

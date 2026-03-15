Authentication System (Node + Express + MongoDB)
================================================

Overview
--------

This project is a production-grade authentication API built with **Node.js**, **Express**, and **MongoDB**. It provides secure user registration, login, and token refresh using JWT access and refresh tokens, with bcrypt password hashing and layered architecture.

Core Features
-------------

- Secure user registration and login
- JWT-based access and refresh tokens
- Bcrypt password hashing
- Centralized error handling and structured logging
- Request validation with Joi
- Rate limiting on authentication endpoints
- CORS configuration for frontend integration

Project Structure
-----------------

- `server.js` – Express app setup, security middleware, route mounting, and startup.
- `src/config/db.js` – MongoDB connection helper.
- `src/utils/logger.js` – Winston-based application and HTTP logging.
- `src/utils/errorHandler.js` – `ApiError`, 404 handler, and global error handler.
- `src/models/User.js` – User model with password hashing and verification.
- `src/services/tokenService.js` – JWT access/refresh token creation and verification.
- `src/services/authService.js` – Business logic for register/login/refresh.
- `src/middleware/authMiddleware.js` – Authentication and role-based authorization.
- `src/middleware/validateRequest.js` – Joi-based request validation.
- `src/middleware/rateLimiter.js` – Rate limiting for auth routes.
- `src/controllers/authController.js` – Request handlers for auth routes.
- `src/routes/authRoutes.js` – `/api/auth` routes.
- `tests/auth.test.js` – Authentication API test suite.

Environment Variables
---------------------

Copy `.env.example` to `.env` and set the following:

- `PORT` – API port (default `4000`).
- `MONGODB_URI` – MongoDB connection string (e.g. `mongodb://localhost:27017/authentication_system`).
- `JWT_ACCESS_SECRET` – Long random secret for access tokens.
- `JWT_REFRESH_SECRET` – Long random secret for refresh tokens.
- `JWT_ACCESS_EXPIRES_IN` – Access token lifetime (e.g. `15m`).
- `JWT_REFRESH_EXPIRES_IN` – Refresh token lifetime (e.g. `7d`).
- `BCRYPT_SALT_ROUNDS` – Bcrypt salt rounds (e.g. `12`).
- `CORS_ORIGIN` – Allowed frontend origin (e.g. `http://localhost:3000`).

Getting Started Locally
-----------------------

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` from `.env.example` and update values.

3. Start MongoDB locally or via Docker.

4. Run the server in development mode:

   ```bash
   npm run dev
   ```

5. Test the health check:

   - `GET /health` → `{ "status": "ok" }`

Authentication Endpoints
------------------------

- `POST /api/auth/register`
  - Body: `{ "email": string, "password": string, "name"?: string }`
  - Creates a user, returns user info and tokens.

- `POST /api/auth/login`
  - Body: `{ "email": string, "password": string }`
  - Authenticates user, returns user info and tokens.

- `POST /api/auth/refresh`
  - Body: `{ "refreshToken": string }`
  - Returns new access and refresh tokens.

Protected Routes (Example)
--------------------------

You can add protected routes using the `authenticate` middleware (for example: `/api/me`). These routes will:

- Require a valid Bearer access token.
- Expose the authenticated user via `req.user`.

Render / Deployment Notes
-------------------------

For platforms like **Render**:

- Set environment variables in the dashboard:
  - `PORT` – leave default or as provided by the platform.
  - `MONGODB_URI` – point to your managed MongoDB (e.g. MongoDB Atlas).
  - `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `BCRYPT_SALT_ROUNDS`, `CORS_ORIGIN`.
- Ensure the start command is:

  ```bash
  npm start
  ```

- If the platform provides a port environment variable, configure it as `PORT` so the server listens correctly.

Testing
-------

- Run tests:

  ```bash
  npm test
  ```

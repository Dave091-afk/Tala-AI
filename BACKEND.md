# Tala AI Backend

The backend uses Vercel Node.js Functions and MySQL. It provides the first authentication foundation for Tala AI.

## API endpoints

- `GET /api/health` — service health check.
- `POST /api/auth/register` — create an account. JSON: `{ "name": "Your Name", "email": "you@example.com", "password": "at-least-8-characters" }`.
- `POST /api/auth/login` — sign in. JSON: `{ "email": "you@example.com", "password": "your-password" }`.
- `GET /api/auth/me` — return the signed-in user.
- `POST /api/auth/logout` — clear the authentication cookie.

Authentication uses a signed JWT in an HttpOnly, Secure, SameSite=Lax cookie. Passwords are hashed with bcrypt; plaintext passwords are never stored.

## Database setup

1. Create a MySQL database named `tala_ai` with your database provider.
2. Run `database/schema.sql` against that database.
3. In Vercel, open Project Settings → Environment Variables.
4. Add `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_SSL`, and `JWT_SECRET` for Production (and Preview if needed).
5. Redeploy after adding the variables.

Use a unique, randomly generated `JWT_SECRET` with at least 32 characters. Never commit real credentials to GitHub.

## Local development

Install dependencies with `npm install`. The frontend runs with `npm run dev`. To run Vercel Functions locally, install/use the Vercel CLI and run `npm run dev:vercel`.

## Important

The existing login screen is still a frontend form until it is connected to these endpoints. The API requires a reachable MySQL database and the environment variables above. No database credentials are included in this repository.

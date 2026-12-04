# KaziNet backend

Express API for the KaziNet job platform, with Better Auth email/password authentication.

## Run locally

1. Copy `.env.example` to `.env` and set a random `BETTER_AUTH_SECRET` with at least 32 bytes.
2. Install dependencies with `npx pnpm install`.
3. Create the Better Auth SQLite tables with `npx pnpm auth:migrate`.
4. Start the development server with `npx pnpm dev`.

Auth routes are mounted at `/api/auth/*` (including sign-up, sign-in, sign-out, and session endpoints).
`GET /api/me` returns the signed-in session. The health endpoint is `GET /api/health`.

Auth data is stored in `data/auth.sqlite`. `BETTER_AUTH_API_KEY` is optional; when present, the
Better Auth Infrastructure dashboard and Sentinel security plugins are enabled.
Use `npx pnpm start` to run the server without file watching.

# KaziNet backend

Express API for the KaziNet job platform, with Better Auth email/password authentication backed by the existing Prisma 7/PostgreSQL project in `database/`.

## Run locally

1. Set `DATABASE_URL` in `.env` for the server and `DIRECT_URL` for migrations when your provider offers a direct endpoint. Set `BETTER_AUTH_SECRET` to a random value of at least 32 bytes.
2. Install dependencies with `npx pnpm install`.
3. Generate the shared Prisma client from `database/prisma/schema.prisma` with `npx pnpm db:generate`.
4. Apply the checked-in database migrations with `npx pnpm db:migrate`.
5. Start the development server with `npx pnpm dev`.

Auth routes are mounted at `/api/auth/*` (including sign-up, sign-in, sign-out, and session endpoints).
`GET /api/me` returns the signed-in session. The health endpoint is `GET /api/health`.

`BETTER_AUTH_API_KEY` is optional; when present, the Better Auth Infrastructure dashboard and
Sentinel security plugins are enabled. Email verification and password reset are not enabled until
an email sender is configured.
Use `npx pnpm start` to run the server without file watching.

## Vercel

The repository-root Vercel project runs the Express API and serves the Vite build from `kazinet-web/dist/`.
Its build compiles the backend and generated Prisma client to `backend/dist/` for the Node.js runtime.
Configure Production environment variables for `DATABASE_URL`, `BETTER_AUTH_SECRET`,
`BETTER_AUTH_API_KEY`, `BETTER_AUTH_URL`, `CLIENT_URL`, and `VITE_API_URL` (`/api`).
Apply checked-in database migrations with `npx pnpm db:migrate` before deploying schema changes.

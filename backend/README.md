# KaziNet backend

Express API for the KaziNet job platform, with Better Auth email/password authentication backed by Prisma 7 and PostgreSQL.

## Run locally

1. Copy `.env.example` to `.env`; set `DATABASE_URL` to your PostgreSQL connection string and `BETTER_AUTH_SECRET` to a random value of at least 32 bytes.
2. Install dependencies with `npx pnpm install`.
3. Generate the initial Prisma client with `npx pnpm db:generate`.
4. Add Better Auth models to the Prisma schema with `npx pnpm auth:schema`.
5. Regenerate the client with `npx pnpm db:generate`.
6. Create and apply the PostgreSQL migration with `npx pnpm db:migrate`.
7. Start the development server with `npx pnpm dev`.

Auth routes are mounted at `/api/auth/*` (including sign-up, sign-in, sign-out, and session endpoints).
`GET /api/me` returns the signed-in session. The health endpoint is `GET /api/health`.

`BETTER_AUTH_API_KEY` is optional; when present, the Better Auth Infrastructure dashboard and
Sentinel security plugins are enabled. Email verification and password reset are not enabled until
an email sender is configured.
Use `npx pnpm start` to run the server without file watching.

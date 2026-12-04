# KaziNet backend

Express API for the KaziNet job platform, with Better Auth email/password authentication backed by the existing Prisma 7/PostgreSQL project in `database/`.

## Run locally

1. Copy `.env.example` to `.env`, replace `YOUR-PASSWORD` in both Supabase URLs (URL-encode special characters), and set `BETTER_AUTH_SECRET` to a random value of at least 32 bytes. `DATABASE_URL` uses the transaction-mode pooler for the server; `DIRECT_URL` uses the session-mode pooler for migrations.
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

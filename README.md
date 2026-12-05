# KaziNet - Job Finder

A full-stack job-finding platform that helps users discover job opportunities and allows employers to publish and manage job listings.

## Tech Stack
- Frontend: React + Vite (`kazinet-web/`)
- Backend: Node.js + Express (`backend/`)
- Database ORM: Prisma 7 (`backend/database/prisma/`)
- Package Manager: pnpm

## How to Run (After Latest Changes)

### 1. Pull latest changes
git pull

### 2. Install
pnpm install

### 3. Update Database (IMPORTANT - we changed the profile fields)
cd backend/database
npx prisma db push
cd ../..

### 4. Run Backend
cd backend
npm run dev

### 5. Run Frontend (new terminal)
cd kazinet-web
npm run dev

Frontend: http://localhost:5173
Backend: http://localhost:5000

### Note
If you get error `Unknown argument skills` - you skipped step 3.
Run `npx prisma db push` and restart backend.

## Data model

**users**

| Column | Notes |
| --- | --- |
| `id` | primary key |
| `name` | full name (seeker) or company name (employer) |
| `email` | unique, stored in lowercase |
| `password_hash` | store a bcrypt hash, never the plain password |
| `role` | `seeker` or `employer` |

**jobs**

| Column | Notes |
| --- | --- |
| `id` | primary key |
| `owner_id` | the employer's `users.id` |
| `title` | |
| `location` | one of: Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Remote |
| `type` | one of: Full time, Part time, Contract, Internship |
| `level` | one of: Entry level, Mid level, Senior level |
| `salary` | whole number, KES per month |
| `description` | sent to the frontend as `desc` |
| `created_at` | sent to the frontend as `date`, e.g. `4 Dec 2026` |

**applications**

| Column | Notes |
| --- | --- |
| `id` | primary key |
| `job_id` | the job applied to |
| `user_id` | the seeker who applied |
| `note` | optional, up to 1000 characters |
| `created_at` | |

`(job_id, user_id)` must be unique, so a seeker can apply to a job only once.

The `company` field of a job is the owner's `name` from `users`, found by joining `jobs.owner_id` to `users.id`. The `applicants` list on the employer dashboard is `applications` joined to `users`.

## License
This project is for learning and development purposes.
Job Finder

A full-stack job-finding platform that helps users discover job opportunities and allows employers to publish and manage job listings.

Tech Stack

- Frontend: React
- Backend: Node.js
- Database ORM: Prisma 7
- Database: To be selected
- Authentication: To be implemented
- Styling: To be selected

Features

- Browse available job listings
- Search and filter jobs
- View detailed job descriptions
- Create and manage job listings
- User authentication and authorization
- Responsive interface for desktop and mobile

Getting Started

Prerequisites

Make sure you have installed:

- Node.js
- npm
- A database supported by Prisma 7

Installation

1. Clone the repository:

   git clone https://github.com/proffkingBen/KaziNet.git
   cd KaziNet

2. Install the project dependencies:

   npm install

3. Configure your environment variables in a ".env" file.

4. Set up Prisma and connect your database according to the project's configuration.

5. Start the development server:

   npm run dev

Project Status

This project is currently under development. Features and setup instructions may change as development progresses.

Future Improvements

- Job application tracking
- Employer dashboards
- Saved jobs
- Email notifications
- Advanced job search filters

## Data model

**users**

| Column          | Notes                                         |
| --------------- | --------------------------------------------- |
| `id`            | primary key                                   |
| `name`          | full name (seeker) or company name (employer) |
| `email`         | unique, stored in lowercase                   |
| `password_hash` | store a bcrypt hash, never the plain password |
| `role`          | `seeker` or `employer`                        |

**jobs**

| Column        | Notes                                                     |
| ------------- | --------------------------------------------------------- |
| `id`          | primary key                                               |
| `owner_id`    | the employer's `users.id`                                 |
| `title`       |                                                           |
| `location`    | one of: Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Remote |
| `type`        | one of: Full time, Part time, Contract, Internship        |
| `level`       | one of: Entry level, Mid level, Senior level              |
| `salary`      | whole number, KES per month                               |
| `description` | sent to the frontend as `desc`                            |
| `created_at`  | sent to the frontend as `date`, e.g. `4 Dec 2026`         |

**applications**

| Column       | Notes                           |
| ------------ | ------------------------------- |
| `id`         | primary key                     |
| `job_id`     | the job applied to              |
| `user_id`    | the seeker who applied          |
| `note`       | optional, up to 1000 characters |
| `created_at` |                                 |

`(job_id, user_id)` must be unique, so a seeker can apply to a job only once.

The `company` field of a job is the owner's `name` from `users`, found by joining `jobs.owner_id` to `users.id`. The `applicants` list on the employer dashboard is `applications` joined to `users`.

License

This project is for learning and development purposes.

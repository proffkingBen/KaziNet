// prisma/seed.ts
// Dev/demo seed data for KaziNet. Safe to run repeatedly (idempotent).
// Run with: npx prisma db seed
//
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"];
if (!connectionString) {
  throw new Error("Set DIRECT_URL or DATABASE_URL in .env before seeding.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const DEV_PASSWORD = "Password123!"; // DEV ONLY. Never use in production.

const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);
const daysFromNow = (n: number) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);

// ---------------------------------------------------------------------------
// Reference data
// ---------------------------------------------------------------------------
const CATEGORIES = [
  "Engineering", "Marketing", "Finance", "Design", "Sales",
  "Healthcare", "Education", "Customer Support", "Operations", "Agriculture",
];

const SKILLS = [
  "JavaScript", "TypeScript", "React", "Node.js", "SQL", "PostgreSQL", "Python",
  "Figma", "Excel", "Communication", "Project Management", "SEO",
  "Social Media", "Accounting", "Sales", "Customer Service", "Data Analysis",
  "Teaching", "Nursing", "Logistics",
];

// ---------------------------------------------------------------------------
// Users, companies, jobs
// ---------------------------------------------------------------------------
const EMPLOYERS = [
  { email: "amina@savannatech.co.ke", name: "Amina Wanjiru" },
  { email: "brian@mavunoagri.co.ke", name: "Brian Otieno" },
  { email: "carol@pwanilogistics.co.ke", name: "Carol Mwangi" },
];

const SEEKERS = [
  {
    email: "john@example.com", fullName: "John Kamau", phone: "+254700111222",
    location: "Nairobi", bio: "Junior full-stack developer who loves building with React and Node.",
    resumeUrl: "https://example.com/resumes/john-kamau.pdf",
    skills: ["JavaScript", "React", "Node.js", "SQL"],
  },
  {
    email: "grace@example.com", fullName: "Grace Achieng", phone: "+254700333444",
    location: "Kisumu", bio: "Digital marketer with 3 years of experience in SEO and social media.",
    resumeUrl: "https://example.com/resumes/grace-achieng.pdf",
    skills: ["SEO", "Social Media", "Communication", "Data Analysis"],
  },
  {
    email: "peter@example.com", fullName: "Peter Mutua", phone: "+254700555666",
    location: "Mombasa", bio: "Accountant seeking finance and operations roles.",
    resumeUrl: "https://example.com/resumes/peter-mutua.pdf",
    skills: ["Accounting", "Excel", "Data Analysis"],
  },
];

const COMPANIES = [
  {
    id: "seed-company-savanna", ownerEmail: "amina@savannatech.co.ke",
    name: "Savanna Tech Ltd", location: "Nairobi",
    website: "https://savannatech.example.com",
    description: "A Nairobi software studio building web and mobile products for East African businesses.",
  },
  {
    id: "seed-company-mavuno", ownerEmail: "brian@mavunoagri.co.ke",
    name: "Mavuno Agri Solutions", location: "Nakuru",
    website: "https://mavunoagri.example.com",
    description: "Agri-tech company connecting smallholder farmers to markets and financing.",
  },
  {
    id: "seed-company-pwani", ownerEmail: "carol@pwanilogistics.co.ke",
    name: "Pwani Logistics", location: "Mombasa",
    website: "https://pwanilogistics.example.com",
    description: "Freight and last-mile delivery company operating across the coast and inland routes.",
  },
];

type SeedJob = {
  id: string; company: string; category: string; title: string; description: string;
  location: string; jobType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERNSHIP";
  workMode: "ON_SITE" | "HYBRID" | "REMOTE"; salaryMin?: number; salaryMax?: number;
  status: "DRAFT" | "PUBLISHED" | "CLOSED"; postedDaysAgo?: number; expiresInDays?: number;
  skills: string[];
};

const JOBS: SeedJob[] = [
  {
    id: "seed-job-01", company: "seed-company-savanna", category: "Engineering",
    title: "Full-Stack Developer",
    description: "Build and maintain features across our React frontend and Node.js APIs. You will work with PostgreSQL and ship weekly with a small, friendly team.",
    location: "Nairobi", jobType: "FULL_TIME", workMode: "HYBRID",
    salaryMin: 150000, salaryMax: 250000, status: "PUBLISHED", postedDaysAgo: 2, expiresInDays: 28,
    skills: ["JavaScript", "TypeScript", "React", "Node.js", "PostgreSQL"],
  },
  {
    id: "seed-job-02", company: "seed-company-savanna", category: "Engineering",
    title: "Junior Frontend Developer",
    description: "Join us to turn designs into responsive React interfaces. Ideal for a recent graduate with a portfolio of projects.",
    location: "Nairobi", jobType: "FULL_TIME", workMode: "ON_SITE",
    salaryMin: 70000, salaryMax: 110000, status: "PUBLISHED", postedDaysAgo: 5, expiresInDays: 25,
    skills: ["JavaScript", "React", "Communication"],
  },
  {
    id: "seed-job-03", company: "seed-company-savanna", category: "Design",
    title: "UI/UX Design Intern",
    description: "Support our design team with wireframes, prototypes and user research. Three-month internship with a possible full-time offer.",
    location: "Nairobi", jobType: "INTERNSHIP", workMode: "ON_SITE",
    salaryMin: 20000, salaryMax: 30000, status: "PUBLISHED", postedDaysAgo: 7, expiresInDays: 21,
    skills: ["Figma", "Communication"],
  },
  {
    id: "seed-job-04", company: "seed-company-savanna", category: "Engineering",
    title: "Backend Engineer (Contract)",
    description: "Six-month contract to design REST APIs and optimise database queries for a fintech client.",
    location: "Remote (Kenya)", jobType: "CONTRACT", workMode: "REMOTE",
    salaryMin: 200000, salaryMax: 320000, status: "PUBLISHED", postedDaysAgo: 1, expiresInDays: 30,
    skills: ["Node.js", "PostgreSQL", "SQL", "TypeScript"],
  },
  {
    id: "seed-job-05", company: "seed-company-mavuno", category: "Marketing",
    title: "Digital Marketing Specialist",
    description: "Plan and run SEO and social media campaigns to grow our farmer community and partner network.",
    location: "Nakuru", jobType: "FULL_TIME", workMode: "HYBRID",
    salaryMin: 80000, salaryMax: 130000, status: "PUBLISHED", postedDaysAgo: 3, expiresInDays: 27,
    skills: ["SEO", "Social Media", "Communication", "Data Analysis"],
  },
  {
    id: "seed-job-06", company: "seed-company-mavuno", category: "Agriculture",
    title: "Field Agronomist",
    description: "Visit partner farms, train farmers on best practices and report on crop performance.",
    location: "Nakuru", jobType: "FULL_TIME", workMode: "ON_SITE",
    salaryMin: 60000, salaryMax: 90000, status: "PUBLISHED", postedDaysAgo: 10, expiresInDays: 20,
    skills: ["Communication", "Data Analysis"],
  },
  {
    id: "seed-job-07", company: "seed-company-mavuno", category: "Finance",
    title: "Accounts Assistant",
    description: "Handle invoicing, reconciliations and monthly reporting for our growing finance team.",
    location: "Nakuru", jobType: "PART_TIME", workMode: "ON_SITE",
    salaryMin: 35000, salaryMax: 50000, status: "PUBLISHED", postedDaysAgo: 4, expiresInDays: 26,
    skills: ["Accounting", "Excel"],
  },
  {
    id: "seed-job-08", company: "seed-company-mavuno", category: "Customer Support",
    title: "Customer Support Agent",
    description: "Support farmers via phone and chat in English and Swahili. Training is provided.",
    location: "Eldoret", jobType: "FULL_TIME", workMode: "ON_SITE",
    salaryMin: 40000, salaryMax: 55000, status: "CLOSED", postedDaysAgo: 45,
    skills: ["Customer Service", "Communication"],
  },
  {
    id: "seed-job-09", company: "seed-company-pwani", category: "Operations",
    title: "Logistics Coordinator",
    description: "Coordinate daily dispatch, track shipments and liaise with drivers and clients.",
    location: "Mombasa", jobType: "FULL_TIME", workMode: "ON_SITE",
    salaryMin: 70000, salaryMax: 100000, status: "PUBLISHED", postedDaysAgo: 6, expiresInDays: 24,
    skills: ["Logistics", "Project Management", "Excel"],
  },
  {
    id: "seed-job-10", company: "seed-company-pwani", category: "Sales",
    title: "Business Development Executive",
    description: "Win new freight clients across the coast region. Commission on top of base salary.",
    location: "Mombasa", jobType: "FULL_TIME", workMode: "HYBRID",
    salaryMin: 90000, salaryMax: 140000, status: "PUBLISHED", postedDaysAgo: 8, expiresInDays: 22,
    skills: ["Sales", "Communication"],
  },
  {
    id: "seed-job-11", company: "seed-company-pwani", category: "Finance",
    title: "Financial Analyst",
    description: "Build financial models, track cost per route and support management with data-driven insights.",
    location: "Mombasa", jobType: "FULL_TIME", workMode: "HYBRID",
    salaryMin: 120000, salaryMax: 180000, status: "PUBLISHED", postedDaysAgo: 2, expiresInDays: 29,
    skills: ["Accounting", "Excel", "Data Analysis", "SQL"],
  },
  {
    id: "seed-job-12", company: "seed-company-pwani", category: "Operations",
    title: "Warehouse Supervisor (Draft)",
    description: "Draft listing, not yet published. Used to test that DRAFT jobs are hidden from public search.",
    location: "Mombasa", jobType: "FULL_TIME", workMode: "ON_SITE",
    salaryMin: 55000, salaryMax: 80000, status: "DRAFT",
    skills: ["Logistics", "Project Management"],
  },
  {
    id: "seed-job-13", company: "seed-company-savanna", category: "Education",
    title: "Part-Time Coding Instructor",
    description: "Teach evenings and weekends at our bootcamp. Cover JavaScript fundamentals and web development.",
    location: "Nairobi", jobType: "PART_TIME", workMode: "ON_SITE",
    salaryMin: 40000, salaryMax: 60000, status: "PUBLISHED", postedDaysAgo: 9, expiresInDays: 18,
    skills: ["JavaScript", "Teaching", "Communication"],
  },
];

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------
async function main() {
  const passwordHash = await bcrypt.hash(DEV_PASSWORD, 10);

  // 1. Categories and skills
  for (const name of CATEGORIES) {
    await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  }
  for (const name of SKILLS) {
    await prisma.skill.upsert({ where: { name }, update: {}, create: { name } });
  }
  const categories = Object.fromEntries((await prisma.category.findMany()).map((c) => [c.name, c.id]));
  const skills = Object.fromEntries((await prisma.skill.findMany()).map((s) => [s.name, s.id]));

  // 2. Admin
  await prisma.user.upsert({
    where: { email: "admin@kazinet.co.ke" },
    update: {},
    create: { email: "admin@kazinet.co.ke", passwordHash, role: "ADMIN", emailVerified: true },
  });

  // 3. Employers
  const employerIds: Record<string, string> = {};
  for (const e of EMPLOYERS) {
    const user = await prisma.user.upsert({
      where: { email: e.email },
      update: {},
      create: { email: e.email, passwordHash, role: "EMPLOYER", emailVerified: true },
    });
    employerIds[e.email] = user.id;
  }

  // 4. Companies and memberships
  for (const c of COMPANIES) {
    await prisma.company.upsert({
      where: { id: c.id },
      update: {},
      create: {
        id: c.id, name: c.name, description: c.description,
        website: c.website, location: c.location,
      },
    });
    const userId = employerIds[c.ownerEmail];
    await prisma.companyMember.upsert({
      where: { userId_companyId: { userId, companyId: c.id } },
      update: {},
      create: { userId, companyId: c.id, role: "OWNER" },
    });
  }

  // 5. Job seekers (user + profile + skills)
  const seekerUserIds: Record<string, string> = {};
  const seekerProfileIds: Record<string, string> = {};
  for (const s of SEEKERS) {
    const user = await prisma.user.upsert({
      where: { email: s.email },
      update: {},
      create: { email: s.email, passwordHash, role: "JOB_SEEKER", emailVerified: true },
    });
    const profile = await prisma.jobSeekerProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id, fullName: s.fullName, phone: s.phone,
        bio: s.bio, resumeUrl: s.resumeUrl, location: s.location,
      },
    });
    seekerUserIds[s.email] = user.id;
    seekerProfileIds[s.email] = profile.id;

    await prisma.seekerSkill.createMany({
      data: s.skills.map((name) => ({ seekerId: profile.id, skillId: skills[name] })),
      skipDuplicates: true,
    });
  }

  // 6. Jobs and their skills
  for (const j of JOBS) {
    const postedAt = j.postedDaysAgo !== undefined ? daysAgo(j.postedDaysAgo) : null;
    const expiresAt = j.expiresInDays !== undefined ? daysFromNow(j.expiresInDays) : null;

    await prisma.job.upsert({
      where: { id: j.id },
      update: {},
      create: {
        id: j.id, companyId: j.company, categoryId: categories[j.category],
        title: j.title, description: j.description, location: j.location,
        jobType: j.jobType, workMode: j.workMode,
        salaryMin: j.salaryMin, salaryMax: j.salaryMax, currency: "KES",
        status: j.status, postedAt, expiresAt,
      },
    });
    await prisma.jobSkill.createMany({
      data: j.skills.map((name) => ({ jobId: j.id, skillId: skills[name] })),
      skipDuplicates: true,
    });
  }

  // 7. Applications
  const applications = [
    { job: "seed-job-01", seeker: "john@example.com", status: "REVIEWED", coverLetter: "I'm excited to apply for the Full-Stack role. I've built several React and Node.js projects." },
    { job: "seed-job-02", seeker: "john@example.com", status: "SUBMITTED", coverLetter: "I'd love to grow as a frontend developer with your team." },
    { job: "seed-job-05", seeker: "grace@example.com", status: "INTERVIEW", coverLetter: "My SEO and social media results make me a strong fit for this role." },
    { job: "seed-job-11", seeker: "peter@example.com", status: "SUBMITTED", coverLetter: "With my accounting background and Excel skills, I can add value quickly." },
    { job: "seed-job-07", seeker: "peter@example.com", status: "REJECTED", coverLetter: "I'm interested in the part-time accounts position." },
  ] as const;

  for (const a of applications) {
    const seekerId = seekerProfileIds[a.seeker];
    await prisma.application.upsert({
      where: { jobId_seekerId: { jobId: a.job, seekerId } },
      update: {},
      create: {
        jobId: a.job, seekerId, status: a.status, coverLetter: a.coverLetter,
        resumeUrl: SEEKERS.find((s) => s.email === a.seeker)!.resumeUrl,
      },
    });
  }

  // 8. Saved jobs
  const saved = [
    { seeker: "john@example.com", job: "seed-job-04" },
    { seeker: "john@example.com", job: "seed-job-13" },
    { seeker: "grace@example.com", job: "seed-job-10" },
    { seeker: "peter@example.com", job: "seed-job-09" },
  ];
  for (const s of saved) {
    const userId = seekerUserIds[s.seeker];
    await prisma.savedJob.upsert({
      where: { userId_jobId: { userId, jobId: s.job } },
      update: {},
      create: { userId, jobId: s.job },
    });
  }

  // 9. Notifications (cleared and recreated so reruns don't duplicate)
  const notifyUserIds = Object.values(seekerUserIds);
  await prisma.notification.deleteMany({ where: { userId: { in: notifyUserIds } } });
  await prisma.notification.createMany({
    data: [
      {
        userId: seekerUserIds["john@example.com"], type: "APPLICATION_STATUS_CHANGED",
        payload: { jobId: "seed-job-01", status: "REVIEWED" }, sentAt: daysAgo(1),
      },
      {
        userId: seekerUserIds["grace@example.com"], type: "APPLICATION_STATUS_CHANGED",
        payload: { jobId: "seed-job-05", status: "INTERVIEW" }, sentAt: daysAgo(1), readAt: daysAgo(0),
      },
      {
        userId: seekerUserIds["peter@example.com"], type: "APPLICATION_STATUS_CHANGED",
        payload: { jobId: "seed-job-07", status: "REJECTED" }, sentAt: daysAgo(2),
      },
    ],
  });

  console.log("Seed complete:");
  console.log(`  ${CATEGORIES.length} categories, ${SKILLS.length} skills`);
  console.log(`  ${EMPLOYERS.length} employers, ${SEEKERS.length} seekers, 1 admin`);
  console.log(`  ${COMPANIES.length} companies, ${JOBS.length} jobs`);
  console.log(`  ${applications.length} applications, ${saved.length} saved jobs, 3 notifications`);
  console.log(`  Dev login password for all seeded users: ${DEV_PASSWORD}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
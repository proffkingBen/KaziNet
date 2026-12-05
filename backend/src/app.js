import cors from "cors";
import express from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.ts";
import { PrismaClient } from "../database/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const app = express();
const clientOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(
  cors({
    origin: clientOrigins,
    credentials: true,
    exposedHeaders: [
      "X-PoW-Challenge",
      "X-PoW-Reason",
      "X-Sentinel-PoW-Challenge",
      "X-Sentinel-PoW-Reason",
    ],
  }),
);

// ---- helpers ----
const makeToken = (userId) =>
  Buffer.from(userId + ":" + crypto.randomBytes(16).toString("hex")).toString(
    "base64",
  );
const getUserId = (req) => {
  const t = (req.headers.authorization || "").replace("Bearer ", "");
  if (!t) return null;
  try {
    return Buffer.from(t, "base64").toString().split(":")[0];
  } catch {
    return null;
  }
};
const customAuth = async (req, res, next) => {
  const id = getUserId(req);
  if (!id) return res.status(401).json({ error: "Not logged in" });
  req.user = await prisma.user.findUnique({ where: { id } });
  if (!req.user) return res.status(401).json({ error: "Not logged in" });
  next();
};
const mapType = (t) =>
  ({
    "Full time": "FULL_TIME",
    "Part time": "PART_TIME",
    Contract: "CONTRACT",
    Internship: "INTERNSHIP",
  })[t] || "FULL_TIME";
const unmapType = (t) =>
  ({
    FULL_TIME: "Full time",
    PART_TIME: "Part time",
    CONTRACT: "Contract",
    INTERNSHIP: "Internship",
  })[t] || "Full time";
const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-KE", {
        day: "numeric",
        month: "short",
      })
    : "Recently";
const getLevel = (desc) => desc?.match(/\[LEVEL:(.*?)\]/)?.[1] || "Entry level";
const cleanDesc = (desc) => (desc || "").replace(/\[LEVEL:.*?\]/, "").trim();
const shapeJob = (j) => ({
  id: j.id,
  title: j.title,
  company: j.company?.name || "KaziNet",
  date: fmtDate(j.postedAt || j.createdAt),
  type: unmapType(j.jobType),
  level: getLevel(j.description),
  location: j.location || "Nairobi",
  salary: j.salaryMin || 0,
  desc: cleanDesc(j.description),
});

// Shape profile for frontend - matches EMPTY_PROFILE in App.jsx
const shapeProfile = (p) => {
  if (!p) return null;
  return {
    phone: p.phone || "",
    headline: p.headline || "",
    location: p.location || "Nairobi",
    experience: p.experience ?? p.experienceYears ?? "",
    education: p.education || "",
    skills: p.skills || [],
    about: p.about || p.summary || "",
    expectedSalary: p.expectedSalary ?? "",
    link: p.link || p.portfolioLink || "",
    cv: p.cv || null,
  };
};

// ---- Custom auth FIRST, before Better Auth handler ----
app.use(express.json());
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: "Fill all fields" });
    if (await prisma.user.findUnique({ where: { email } }))
      return res
        .status(400)
        .json({ error: "Email already registered. Log in instead." });
    const isEmployer = role === "employer";
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: await bcrypt.hash(password, 10),
        role: isEmployer ? "EMPLOYER" : "JOB_SEEKER",
      },
    });
    if (isEmployer)
      await prisma.company.create({
        data: { name, members: { create: { userId: user.id, role: "OWNER" } } },
      });
    else
      await prisma.jobSeekerProfile.create({
        data: { userId: user.id, fullName: name },
      });
    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: isEmployer ? "employer" : "seeker",
      },
      token: makeToken(user.id),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Signup failed: " + e.message });
  }
});
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (
      !user ||
      !user.passwordHash ||
      !(await bcrypt.compare(password, user.passwordHash))
    )
      return res.status(400).json({ error: "Invalid email or password" });
    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role === "EMPLOYER" ? "employer" : "seeker",
      },
      token: makeToken(user.id),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Login failed: " + e.message });
  }
});

// ---- NEW: Profile ----
app.get("/api/profile", customAuth, async (req, res) => {
  try {
    let profile = await prisma.jobSeekerProfile.findUnique({
      where: { userId: req.user.id },
    });
    if (!profile) {
      profile = await prisma.jobSeekerProfile.create({
        data: { userId: req.user.id, fullName: req.user.name },
      });
    }
    res.json(shapeProfile(profile));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});
app.put("/api/profile", customAuth, async (req, res) => {
  try {
    const {
      phone,
      headline,
      location,
      experience,
      education,
      skills,
      about,
      expectedSalary,
      link,
      cv,
    } = req.body;
    const data = {
      phone: phone || "",
      headline: headline || "",
      location: location || "Nairobi",
      experience:
        experience === "" || experience == null ? null : Number(experience),
      education: education || "",
      skills: Array.isArray(skills) ? skills : [],
      about: about || "",
      expectedSalary:
        expectedSalary === "" || expectedSalary == null
          ? null
          : Number(expectedSalary),
      link: link || "",
      cv: cv || null,
    };
    const profile = await prisma.jobSeekerProfile.upsert({
      where: { userId: req.user.id },
      update: data,
      create: { userId: req.user.id, fullName: req.user.name, ...data },
    });
    res.json(shapeProfile(profile));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Save failed: " + e.message });
  }
});

// ---- Jobs / Applications / Employer ----
app.get("/api/jobs", async (req, res) => {
  try {
    const { q, location, type, level, minSalary } = req.query;
    const jobs = await prisma.job.findMany({
      where: { status: "PUBLISHED" },
      include: { company: true },
      orderBy: { createdAt: "desc" },
    });
    let out = jobs.map(shapeJob);
    if (q)
      out = out.filter((j) =>
        (j.title + j.company).toLowerCase().includes(q.toLowerCase()),
      );
    if (location) out = out.filter((j) => j.location === location);
    if (type) out = out.filter((j) => type.split(",").includes(j.type));
    if (level) out = out.filter((j) => level.split(",").includes(j.level));
    if (minSalary) out = out.filter((j) => j.salary >= +minSalary);
    res.json(out);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});
app.post("/api/jobs", customAuth, async (req, res) => {
  try {
    if (req.user.role !== "EMPLOYER")
      return res.status(403).json({ error: "Only employers can post" });
    const { title, location, type, level, salary, desc } = req.body;
    const member = await prisma.companyMember.findFirst({
      where: { userId: req.user.id },
    });
    if (!member) return res.status(400).json({ error: "No company found" });
    const job = await prisma.job.create({
      data: {
        companyId: member.companyId,
        title,
        description: (desc || "") + ` [LEVEL:${level || "Entry level"}]`,
        location,
        jobType: mapType(type),
        salaryMin: +salary || 0,
        salaryMax: +salary || 0,
        status: "PUBLISHED",
        postedAt: new Date(),
      },
      include: { company: true },
    });
    res.json(shapeJob(job));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});
app.get("/api/employer/jobs", customAuth, async (req, res) => {
  try {
    const member = await prisma.companyMember.findFirst({
      where: { userId: req.user.id },
    });
    if (!member) return res.json([]);
    const jobs = await prisma.job.findMany({
      where: { companyId: member.companyId },
      include: {
        company: true,
        applications: { include: { seeker: { include: { user: true } } } },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(
      jobs.map((j) => ({
        ...shapeJob(j),
        applicants: j.applications.map((a) => ({
          name: a.seeker.fullName || a.seeker.user?.name || "Applicant",
          email: a.seeker.user?.email || "",
          note: a.coverLetter || "",
          profile: shapeProfile(a.seeker),
        })),
      })),
    );
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});
app.get("/api/applications/mine", customAuth, async (req, res) => {
  try {
    const profile = await prisma.jobSeekerProfile.findUnique({
      where: { userId: req.user.id },
    });
    if (!profile) return res.json({ jobIds: [] });
    const apps = await prisma.application.findMany({
      where: { seekerId: profile.id },
    });
    res.json({ jobIds: apps.map((a) => a.jobId) });
  } catch (e) {
    res.json({ jobIds: [] });
  }
});
app.post("/api/jobs/:id/apply", customAuth, async (req, res) => {
  try {
    const profile = await prisma.jobSeekerProfile.findUnique({
      where: { userId: req.user.id },
    });
    if (!profile)
      return res
        .status(400)
        .json({ error: "Complete your seeker profile first" });
    await prisma.application.create({
      data: {
        jobId: req.params.id,
        seekerId: profile.id,
        coverLetter: req.body.note || "",
      },
    });
    res.json({ ok: true });
  } catch (e) {
    if (e.code === "P2002")
      return res.status(400).json({ error: "You already applied" });
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ---- Better Auth ----
app.all("/api/auth/*", toNodeHandler(auth));

app.get("/api/health", (_req, res) => res.status(200).json({ status: "ok" }));
app.get("/api/me", async (req, res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    if (!session) return res.status(401).json({ error: "Unauthorized" });
    return res.status(200).json(session);
  } catch (error) {
    return next(error);
  }
});

app.use((_req, res) => res.status(404).json({ error: "Not found" }));
app.use((err, _req, res, next) => {
  if (res.headersSent) return next(err);
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

export default app;

import cors from "cors";
import express from "express";
import { metric } from "@vercel/functions";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.ts";

const app = express();
const clientOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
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

app.use("/api", (req, res, next) => {
  if (req.path === "/health") {
    return next();
  }

  const startedAt = performance.now();
  const route = req.path.startsWith("/auth/") ? "auth" : "api";

  res.once("finish", () => {
    const outcome = res.statusCode < 500 ? "success" : "error";
    metric("api.requests", 1, { route, outcome });
    metric("api.duration_ms", performance.now() - startedAt, { route, outcome });
  });

  next();
});

// Better Auth must run before body parsers so it can read the request body.
app.all("/api/auth/*", toNodeHandler(auth));

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/me", async (req, res, next) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    return res.status(200).json(session);
  } catch (error) {
    return next(error);
  }
});

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, _req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

export default app;

import dotenv from "dotenv";
import { resolve } from "node:path";
import { defineConfig } from "prisma/config";

dotenv.config({ path: resolve(__dirname, "../.env") });

const datasourceUrl = process.env["DIRECT_URL"] || process.env["DATABASE_URL"];
if (!datasourceUrl) {
  throw new Error("Set DIRECT_URL or DATABASE_URL in backend/.env before running Prisma commands.");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: datasourceUrl,
  },
});

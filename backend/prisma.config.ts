import "dotenv/config";

import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "database/prisma/schema.prisma",
  migrations: {
    path: "database/prisma/migrations",
  },
  datasource: {
    url: process.env["DIRECT_URL"] || env("DATABASE_URL"),
  },
});

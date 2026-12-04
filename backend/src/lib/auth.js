import "dotenv/config";

import Database from "better-sqlite3";
import { betterAuth } from "better-auth";
import { dash, sentinel } from "@better-auth/infra";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const configDirectory = dirname(fileURLToPath(import.meta.url));
const databasePath = resolve(configDirectory, "../../data/auth.sqlite");
const databaseUrl = process.env.BETTER_AUTH_URL || `http://localhost:${process.env.PORT || 3000}`;
const trustedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const apiKey = process.env.BETTER_AUTH_API_KEY;
const secret = process.env.BETTER_AUTH_SECRET;

if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
  throw new Error("BETTER_AUTH_SECRET must be set to a random value of at least 32 bytes.");
}

mkdirSync(dirname(databasePath), { recursive: true });

const plugins = apiKey
  ? [
      dash({ apiKey }),
      sentinel({
        apiKey,
        security: {
          credentialStuffing: {
            enabled: true,
            action: "challenge",
            thresholds: { challenge: 3, block: 5 },
          },
          compromisedPassword: {
            enabled: true,
            action: "block",
            minBreachCount: 1,
          },
        },
      }),
    ]
  : [];

export const auth = betterAuth({
  baseURL: databaseUrl,
  secret,
  database: new Database(databasePath),
  trustedOrigins,
  emailAndPassword: {
    enabled: true,
  },
  plugins,
});

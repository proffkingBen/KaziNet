import "dotenv/config";

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { dash, sentinel } from "@better-auth/infra";
import { prisma } from "./prisma";

const apiKey = process.env.BETTER_AUTH_API_KEY;
const clientOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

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
  baseURL: process.env.BETTER_AUTH_URL || `http://localhost:${process.env.PORT || 3000}`,
  secret: process.env.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  trustedOrigins: clientOrigins,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 12,
    maxPasswordLength: 256,
  },
  rateLimit: {
    enabled: true,
    storage: "database",
    customRules: {
      "/api/auth/sign-in/email": { window: 60, max: 5 },
      "/api/auth/sign-up/email": { window: 60, max: 3 },
    },
  },
  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
  },
  plugins,
});

export type Session = typeof auth.$Infer.Session;


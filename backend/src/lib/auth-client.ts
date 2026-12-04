import { sentinelClient } from "@better-auth/infra/client";
import { createAuthClient } from "better-auth/client";

const clientBaseURL =
  (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL ||
  "http://localhost:3000";

export const authClient = createAuthClient({
  baseURL: clientBaseURL,
  plugins: [
    sentinelClient({ autoSolveChallenge: true }),
  ],
});

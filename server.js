import express from "express";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import app from "./backend/dist/src/app.js";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const frontendDirectory = resolve(projectRoot, "kazinet-web", "dist");
const frontendIndex = resolve(frontendDirectory, "index.html");
const server = express();

server.use(express.static(frontendDirectory));
if (existsSync(frontendIndex)) {
  server.get(/^\/(?!api(?:\/|$)).*/, (_req, res, next) => {
    res.sendFile(frontendIndex, (error) => {
      if (error) {
        next(error);
      }
    });
  });
}
server.use(app);

export default server;

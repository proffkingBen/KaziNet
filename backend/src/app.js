const express = require("express");

const app = express();

app.disable("x-powered-by");
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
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

module.exports = app;

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const config = require("./config/env");
const { createApiRouter } = require("./modules");
const { notFound, errorHandler } = require("./middleware/error-handler");

function createApp(options = {}) {
  const app = express();

  app.disable("x-powered-by");
  // Behind one proxy (Vercel / the Next.js server), so req.ip is the visitor's address.
  app.set("trust proxy", 1);

  app.use(helmet());
  app.use(
    cors({
      origin: config.clientOrigins,
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type", "x-api-key"],
    }),
  );
  app.use(express.json({ limit: "20kb" }));

  app.get("/health", (req, res) => res.json({ status: "ok", uptime: Math.round(process.uptime()) }));
  app.get("/", (req, res) => res.json({ name: "Huurbaken API", version: "v1", docs: "/api/v1" }));

  app.use("/api/v1", createApiRouter(options));

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };

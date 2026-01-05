import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { apiRouter } from "./routes/api.js";
import { config } from "./lib/config.js";
import { logger } from "./lib/logger.js";

const app = express();

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: config.cors.origin,
    credentials: config.cors.credentials,
  })
);
app.use(morgan("combined"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.use(config.api.prefix, apiRouter);

// Health check endpoint
app.get("/", (_req, res) => {
  res.json({
    message: "Simba Beer Backend API",
    version: "1.0.0",
    status: "running",
    timestamp: new Date().toISOString(),
    runtime: "Bun",
    environment: config.nodeEnv,
  });
});

// 404 handler
app.use("*", (req, res) => {
  logger.warn("Route not found", { path: req.originalUrl, method: req.method });
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
    method: req.method,
  });
});

// Error handler
app.use(
  (
    err: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    logger.error("Request error", {
      error: err.message,
      stack: err.stack,
      path: _req.originalUrl,
      method: _req.method,
    });

    res.status(err.status || 500).json({
      error:
        config.nodeEnv === "production" ? "Internal server error" : err.message,
      ...(config.nodeEnv !== "production" && { stack: err.stack }),
    });
  }
);

// Start server
const server = app.listen(config.port, () => {
  logger.info(`🚀 Simba Beer API running on http://localhost:${config.port}`);
  logger.info(`📊 Environment: ${config.nodeEnv}`);
  logger.info(`⚡ Runtime: Bun`);
  logger.info(`🗄️  Database: Not connected (configure .env to enable)`);
});

// Graceful shutdown
const shutdown = () => {
  logger.info("Shutting down gracefully...");
  server.close(() => {
    logger.info("Server shut down complete");
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

export default app;

import { Router } from "express";
import { authRouter } from "./auth.js";
import uploadRouter from "./upload.js";
import { authenticateToken } from "../middleware/auth.js";
import chatRouter from "./chat.js";

export const apiRouter = Router();

// Auth routes
apiRouter.use("/auth", authRouter);

// Upload routes
apiRouter.use("/upload", uploadRouter);

// Chat route (RAG)
apiRouter.use("/chat", chatRouter);

// Health check endpoint
apiRouter.get("/health", (_req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: "1.0.0",
  });
});

// System info endpoint
apiRouter.get("/info", (_req, res) => {
  res.json({
    name: "Simba Beer API",
    version: "1.0.0",
    runtime: "Bun",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  });
});

// Test endpoints for development
apiRouter.get("/test", (_req, res) => {
  res.json({
    message: "Test endpoint working",
    query: _req.query,
    timestamp: new Date().toISOString(),
  });
});

apiRouter.post("/test", (_req, res) => {
  res.json({
    message: "POST test endpoint working",
    body: _req.body,
    timestamp: new Date().toISOString(),
  });
});

// Demo users endpoint (development only)
apiRouter.get("/demo-users", (_req, res) => {
  if (process.env.NODE_ENV === "production") {
    return res.status(404).json({
      error: "Not found",
      message: "This endpoint is not available in production",
    });
  }

  res.json({
    message: "Demo users for testing",
    users: [
      {
        username: "admin",
        email: "admin@simba.com",
        password: "password",
        role: "admin",
      },
      {
        username: "manager",
        email: "manager@simba.com",
        password: "password",
        role: "manager",
      },
      {
        username: "user",
        email: "user@simba.com",
        password: "password",
        role: "user",
      },
    ],
    note: 'Use any of these credentials to login. Password is "password" for all users.',
  });
});

// Protected endpoints (require authentication)
apiRouter.get("/outlets", authenticateToken, (req, res) => {
  res.json({
    message: "Outlets endpoint - to be implemented",
    data: [],
    user: req.user,
  });
});

apiRouter.get("/products", authenticateToken, (req, res) => {
  res.json({
    message: "Products endpoint - to be implemented",
    data: [],
    user: req.user,
  });
});

apiRouter.get("/sales", authenticateToken, (req, res) => {
  res.json({
    message: "Sales endpoint - to be implemented",
    data: [],
    user: req.user,
  });
});

apiRouter.get("/stock", authenticateToken, (req, res) => {
  res.json({
    message: "Stock endpoint - to be implemented",
    data: [],
    user: req.user,
  });
});

apiRouter.get("/reports", authenticateToken, (req, res) => {
  res.json({
    message: "Reports endpoint - to be implemented",
    data: [],
    user: req.user,
  });
});

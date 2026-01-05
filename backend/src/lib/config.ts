// Configuration loader for environment variables
export const config = {
  // Server
  port: parseInt(process.env.PORT || "4001"),
  nodeEnv: process.env.NODE_ENV || "development",

  // Database
  database: {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    name: process.env.DB_NAME || "simba_beer_db",
    user: process.env.DB_USER || "simba_app_user",
    password: process.env.DB_PASSWORD || "",
    ssl: process.env.DB_SSL === "true",
    pool: {
      min: parseInt(process.env.DB_POOL_MIN || "2"),
      max: parseInt(process.env.DB_POOL_MAX || "10"),
      idleTimeout: parseInt(process.env.DB_POOL_IDLE_TIMEOUT || "30000"),
    },
  },

  // CORS
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:4000",
    credentials: process.env.CORS_CREDENTIALS === "true",
  },

  // Rate limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "900000"), // 15 minutes
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100"),
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || "info",
    file: process.env.LOG_FILE || "logs/app.log",
  },

  // API
  api: {
    version: process.env.API_VERSION || "v1",
    prefix: process.env.API_PREFIX || "/api",
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || "fallback_secret_change_in_production",
    expiresIn: process.env.JWT_EXPIRES_IN || "24h",
  },
} as const;

// Validate required environment variables
export function validateConfig(): void {
  const required = ["DB_NAME", "DB_USER", "DB_PASSWORD", "JWT_SECRET"];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.warn("⚠️  Missing environment variables:", missing.join(", "));
    console.warn("⚠️  Using default values - check .env file");
  }
}

export default config;

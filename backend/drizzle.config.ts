import type { Config } from "drizzle-kit";

export default {
  schema: "./src/lib/schema.ts",
  out: "./database/migrations",
  driver: "pg",
  dbCredentials: {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432"),
    user: process.env.DB_USER || "simba_app_user",
    password: process.env.DB_PASSWORD || "dev_password",
    database: process.env.DB_NAME || "simba_beer_db",
  },
  verbose: true,
  strict: true,
} satisfies Config;

import "dotenv/config";
import { testConnection } from "./lib/database";
import { logger } from "./lib/logger";

/**
 * Standalone script to test database connection
 * Run with: npm run test:db or bun run test:db
 */
async function main() {
  logger.info("🔍 Testing database connection...");
  logger.info(`📍 Host: ${process.env.DB_HOST}`);
  logger.info(`📍 Database: ${process.env.DB_NAME}`);
  logger.info(`📍 User: ${process.env.DB_USER}`);
  logger.info(`📍 SSL: ${process.env.DB_SSL}`);

  try {
    const isConnected = await testConnection();

    if (isConnected) {
      logger.info("✅ Database connection test PASSED");
      process.exit(0);
    } else {
      logger.error("❌ Database connection test FAILED");
      process.exit(1);
    }
  } catch (error) {
    logger.error("❌ Database connection test FAILED with error:", error);
    process.exit(1);
  }
}

main();

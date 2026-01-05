// Simple logger utility
export enum LogLevel {
  ERROR = 0,
  WARN = 1,
  INFO = 2,
  DEBUG = 3,
}

class Logger {
  private level: LogLevel;

  constructor(level: string = "info") {
    this.level = this.parseLevel(level);
  }

  private parseLevel(level: string): LogLevel {
    switch (level.toLowerCase()) {
      case "error":
        return LogLevel.ERROR;
      case "warn":
        return LogLevel.WARN;
      case "info":
        return LogLevel.INFO;
      case "debug":
        return LogLevel.DEBUG;
      default:
        return LogLevel.INFO;
    }
  }

  private formatMessage(level: string, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? ` ${JSON.stringify(meta)}` : "";
    return `[${timestamp}] ${level.toUpperCase()}: ${message}${metaStr}`;
  }

  private log(
    level: LogLevel,
    levelName: string,
    message: string,
    meta?: any
  ): void {
    if (level <= this.level) {
      const formatted = this.formatMessage(levelName, message, meta);

      if (level === LogLevel.ERROR) {
        console.error(formatted);
      } else if (level === LogLevel.WARN) {
        console.warn(formatted);
      } else {
        console.log(formatted);
      }
    }
  }

  error(message: string, meta?: any): void {
    this.log(LogLevel.ERROR, "error", message, meta);
  }

  warn(message: string, meta?: any): void {
    this.log(LogLevel.WARN, "warn", message, meta);
  }

  info(message: string, meta?: any): void {
    this.log(LogLevel.INFO, "info", message, meta);
  }

  debug(message: string, meta?: any): void {
    this.log(LogLevel.DEBUG, "debug", message, meta);
  }
}

// Create default logger instance
export const logger = new Logger(process.env.LOG_LEVEL || "info");

export default logger;

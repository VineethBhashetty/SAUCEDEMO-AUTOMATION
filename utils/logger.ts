/**
 * Logger Utility
 * Provides logging capabilities for debugging and test tracking
 */

enum LogLevel {
  INFO = 'INFO',
  DEBUG = 'DEBUG',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

class Logger {
  private isDevelopment: boolean;

  constructor() {
    this.isDevelopment = process.env.DEBUG === 'true' || process.env.ENVIRONMENT === 'local';
  }

  /**
   * Format log message with timestamp and level
   */
  private formatMessage(level: LogLevel, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message}`;
  }

  /**
   * Log info level messages
   */
  info(message: string): void {
    console.log(this.formatMessage(LogLevel.INFO, message));
  }

  /**
   * Log debug level messages (only in development)
   */
  debug(message: string): void {
    if (this.isDevelopment) {
      console.debug(this.formatMessage(LogLevel.DEBUG, message));
    }
  }

  /**
   * Log warning level messages
   */
  warn(message: string): void {
    console.warn(this.formatMessage(LogLevel.WARN, message));
  }

  /**
   * Log error level messages
   */
  error(message: string, error?: Error): void {
    console.error(this.formatMessage(LogLevel.ERROR, message));
    if (error) {
      console.error(error.stack);
    }
  }

  /**
   * Log test step for better tracking
   */
  step(stepNumber: number, description: string): void {
    this.info(`STEP ${stepNumber}: ${description}`);
  }

  /**
   * Log test section
   */
  section(sectionName: string): void {
    this.info(`\n${'='.repeat(50)}\n${sectionName}\n${'='.repeat(50)}\n`);
  }

  /**
   * Log test result
   */
  testResult(testName: string, passed: boolean): void {
    const status = passed ? '✅ PASSED' : '❌ FAILED';
    this.info(`Test: ${testName} - ${status}`);
  }
}

export const logger = new Logger();

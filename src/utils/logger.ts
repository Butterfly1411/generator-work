type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, any>;
  stack?: string;
}

class Logger {
  private isProduction: boolean;
  private enableConsole: boolean;

  constructor() {
    this.isProduction = process.env.NODE_ENV === 'production';
    this.enableConsole = process.env.ENABLE_CONSOLE_LOGS !== 'false';
  }

  private formatMessage(level: LogLevel, message: string, context?: Record<string, any>): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
    };
  }

  private shouldLog(level: LogLevel): boolean {
    if (this.isProduction && level === 'debug') {
      return false;
    }
    return true;
  }

  private logToConsole(entry: LogEntry): void {
    if (!this.enableConsole) return;

    const consoleMethod = entry.level === 'debug' ? 'log' : entry.level;
    const emoji = {
      debug: '🔍',
      info: 'ℹ️',
      warn: '⚠️',
      error: '❌',
    }[entry.level];

    console[consoleMethod](
      `${emoji} [${entry.level.toUpperCase()}] ${entry.timestamp}`,
      entry.message,
      entry.context || ''
    );
  }

  private async logToService(entry: LogEntry): Promise<void> {
    if (!this.isProduction) return;

    try {
      // Send to external logging service
      // Example: await fetch('/api/logs', { method: 'POST', body: JSON.stringify(entry) });
    } catch (error) {
      console.error('Failed to send log to service:', error);
    }
  }

  debug(message: string, context?: Record<string, any>): void {
    if (!this.shouldLog('debug')) return;
    const entry = this.formatMessage('debug', message, context);
    this.logToConsole(entry);
  }

  info(message: string, context?: Record<string, any>): void {
    if (!this.shouldLog('info')) return;
    const entry = this.formatMessage('info', message, context);
    this.logToConsole(entry);
    this.logToService(entry);
  }

  warn(message: string, context?: Record<string, any>): void {
    if (!this.shouldLog('warn')) return;
    const entry = this.formatMessage('warn', message, context);
    this.logToConsole(entry);
    this.logToService(entry);
  }

  error(message: string, error?: Error, context?: Record<string, any>): void {
    if (!this.shouldLog('error')) return;
    const entry: LogEntry = {
      ...this.formatMessage('error', message, context),
      stack: error?.stack,
    };
    this.logToConsole(entry);
    this.logToService(entry);
  }
}

export const logger = new Logger();
export default logger;
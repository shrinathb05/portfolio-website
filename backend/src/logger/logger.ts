export interface ILogger {
  info(message: string, ...meta: unknown[]): void;
  error(message: string, ...meta: unknown[]): void;
  warn(message: string, ...meta: unknown[]): void;
  debug(message: string, ...meta: unknown[]): void;
}

class Logger implements ILogger {
  private formatMessage(level: string, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
  }

  info(message: string, ...meta: unknown[]): void {
    console.log(this.formatMessage('info', message), ...meta);
  }

  error(message: string, ...meta: unknown[]): void {
    console.error(this.formatMessage('error', message), ...meta);
  }

  warn(message: string, ...meta: unknown[]): void {
    console.warn(this.formatMessage('warn', message), ...meta);
  }

  debug(message: string, ...meta: unknown[]): void {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(this.formatMessage('debug', message), ...meta);
    }
  }
}

export const logger = new Logger();

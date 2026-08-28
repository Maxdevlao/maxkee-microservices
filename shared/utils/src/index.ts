export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createLogger(serviceName: string) {
  return {
    info: (message: string, meta?: Record<string, unknown>) => {
      console.log(JSON.stringify({ level: 'info', service: serviceName, message, ...meta, timestamp: new Date().toISOString() }));
    },
    error: (message: string, meta?: Record<string, unknown>) => {
      console.error(JSON.stringify({ level: 'error', service: serviceName, message, ...meta, timestamp: new Date().toISOString() }));
    },
    warn: (message: string, meta?: Record<string, unknown>) => {
      console.warn(JSON.stringify({ level: 'warn', service: serviceName, message, ...meta, timestamp: new Date().toISOString() }));
    },
  };
}

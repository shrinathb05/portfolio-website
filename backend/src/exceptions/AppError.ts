export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly errors?: unknown[];

  constructor(
    message: string,
    statusCode: number = 500,
    isOperational: boolean = true,
    errors?: unknown[],
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);

    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.errors = errors;

    Error.captureStackTrace(this, this.constructor);
  }

  public static badRequest(message: string = 'Bad Request', errors?: unknown[]): AppError {
    return new AppError(message, 400, true, errors);
  }

  public static unauthorized(message: string = 'Unauthorized'): AppError {
    return new AppError(message, 401, true);
  }

  public static forbidden(message: string = 'Forbidden'): AppError {
    return new AppError(message, 403, true);
  }

  public static notFound(message: string = 'Resource Not Found'): AppError {
    return new AppError(message, 404, true);
  }

  public static conflict(message: string = 'Conflict Error'): AppError {
    return new AppError(message, 409, true);
  }

  public static internal(message: string = 'Internal Server Error'): AppError {
    return new AppError(message, 500, false);
  }
}

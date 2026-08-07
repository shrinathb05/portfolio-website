import { Request, Response, NextFunction } from 'express';
import { AppError } from '../exceptions/AppError';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../logger/logger';
import { env } from '../config/env';

export const errorMiddleware = (
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;
  const isOperational = isAppError ? err.isOperational : false;
  const message =
    isOperational || env.nodeEnv === 'development' ? err.message : 'Internal Server Error';
  const errors = isAppError ? err.errors || null : null;

  // Log error using Pino logger
  logger.error(
    {
      err: {
        message: err.message,
        name: err.name,
        stack: err.stack,
        statusCode,
        isOperational,
      },
      req: {
        method: req.method,
        url: req.originalUrl,
        ip: req.ip,
      },
    },
    `[${statusCode}] ${err.message} on ${req.method} ${req.originalUrl}`,
  );

  // Return detailed response in development mode
  if (env.nodeEnv === 'development') {
    res.status(statusCode).json({
      success: false,
      statusCode,
      message: err.message,
      errors,
      stack: err.stack,
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // Return sanitized response in production mode
  ApiResponse.send(res, statusCode, false, message, null, errors);
};

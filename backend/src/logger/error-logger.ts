import { Request, Response, NextFunction } from 'express';
import { logger } from './logger';

export const errorLogger = (
  err: Error & { statusCode?: number },
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  logger.error(
    {
      err: {
        message: err.message,
        name: err.name,
        stack: err.stack,
        statusCode: err.statusCode || 500,
      },
      req: {
        method: req.method,
        url: req.originalUrl,
        ip: req.ip,
        headers: req.headers,
      },
    },
    `Uncaught Error on ${req.method} ${req.originalUrl}: ${err.message}`,
  );

  next(err);
};

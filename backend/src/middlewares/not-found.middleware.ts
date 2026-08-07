import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../utils/ApiResponse';

export const notFoundMiddleware = (req: Request, res: Response, _next: NextFunction): void => {
  ApiResponse.notFound(res, `Cannot ${req.method} ${req.originalUrl}`);
};

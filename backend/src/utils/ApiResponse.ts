import { Response } from 'express';

export interface IApiResponsePayload<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T | null;
  errors?: unknown[] | null;
  timestamp: string;
}

export class ApiResponse {
  public static send<T>(
    res: Response,
    statusCode: number,
    success: boolean,
    message: string,
    data: T | null = null,
    errors: unknown[] | null = null,
  ): Response {
    const responsePayload: IApiResponsePayload<T> = {
      success,
      statusCode,
      message,
      data,
      errors,
      timestamp: new Date().toISOString(),
    };

    return res.status(statusCode).json(responsePayload);
  }

  public static success<T>(
    res: Response,
    data: T | null = null,
    message: string = 'Success',
    statusCode: number = 200,
  ): Response {
    return this.send(res, statusCode, true, message, data, null);
  }

  public static created<T>(
    res: Response,
    data: T | null = null,
    message: string = 'Resource created successfully',
  ): Response {
    return this.send(res, 201, true, message, data, null);
  }

  public static badRequest(
    res: Response,
    message: string = 'Bad Request',
    errors: unknown[] | null = null,
  ): Response {
    return this.send(res, 400, false, message, null, errors);
  }

  public static unauthorized(
    res: Response,
    message: string = 'Unauthorized access',
  ): Response {
    return this.send(res, 401, false, message, null, null);
  }

  public static forbidden(
    res: Response,
    message: string = 'Forbidden resource',
  ): Response {
    return this.send(res, 403, false, message, null, null);
  }

  public static notFound(
    res: Response,
    message: string = 'Requested resource not found',
  ): Response {
    return this.send(res, 404, false, message, null, null);
  }

  public static internalError(
    res: Response,
    message: string = 'Internal Server Error',
    errors: unknown[] | null = null,
  ): Response {
    return this.send(res, 500, false, message, null, errors);
  }
}

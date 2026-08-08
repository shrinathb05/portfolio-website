import { Request, Response } from 'express';
import { env } from '../../config/env';
import { checkDatabaseConnection } from '../../config/database';
import { ApiResponse } from '../../utils/ApiResponse';

export class HealthController {
  public getHealth = async (_req: Request, res: Response): Promise<Response> => {
    const isDbConnected = await checkDatabaseConnection();
    const appStatus = isDbConnected ? 'UP' : 'DEGRADED';
    const dbStatus = isDbConnected ? 'HEALTHY' : 'UNHEALTHY';

    const healthData = {
      status: appStatus,
      database: dbStatus,
      timestamp: new Date().toISOString(),
      environment: env.nodeEnv,
      version: '1.0.0',
    };

    const statusCode = isDbConnected ? 200 : 503;

    return ApiResponse.send(
      res,
      statusCode,
      isDbConnected,
      `Health check status: ${appStatus}`,
      healthData,
    );
  };

  public getReadiness = async (_req: Request, res: Response): Promise<Response> => {
    const isDbConnected = await checkDatabaseConnection();

    if (isDbConnected) {
      return ApiResponse.send(res, 200, true, 'Service is ready to accept traffic', {
        ready: true,
        database: 'CONNECTED',
      });
    }

    return ApiResponse.send(res, 503, false, 'Service is not ready - Database unavailable', {
      ready: false,
      database: 'DISCONNECTED',
    });
  };
}

export const healthController = new HealthController();

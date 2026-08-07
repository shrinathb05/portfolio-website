import { Request, Response } from 'express';
import { env } from '../../config/env';

export class HealthController {
  public getHealth = (_req: Request, res: Response): void => {
    res.status(200).json({
      status: 'UP',
      timestamp: new Date().toISOString(),
      environment: env.nodeEnv,
      version: '1.0.0',
    });
  };
}

export const healthController = new HealthController();

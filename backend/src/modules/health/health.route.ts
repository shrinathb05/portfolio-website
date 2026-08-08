import { Router } from 'express';
import { healthController } from './health.controller';
import { validate } from '../../middlewares/validate.middleware';
import { healthCheckSchema } from './health.schema';
import { asyncHandler } from '../../utils/AsyncHandler';

const router = Router();

/**
 * @route GET /api/v1/health
 * @desc Overall application health check
 */
router.get('/', validate(healthCheckSchema), asyncHandler(healthController.getHealth));

/**
 * @route GET /api/v1/health/ready
 * @desc Dependency readiness probe (Database connectivity check)
 */
router.get('/ready', asyncHandler(healthController.getReadiness));

export default router;

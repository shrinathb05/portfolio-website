import { Router } from 'express';
import { healthController } from './health.controller';
import { validate } from '../../middlewares/validate.middleware';
import { healthCheckSchema } from './health.schema';
import { asyncHandler } from '../../utils/AsyncHandler';

const router = Router();

router.get('/', validate(healthCheckSchema), asyncHandler(healthController.getHealth));

export default router;

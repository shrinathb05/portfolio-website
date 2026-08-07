import { Router } from 'express';
import { healthController } from './health.controller';
import { validate } from '../../middlewares/validate.middleware';
import { healthCheckSchema } from './health.schema';

const router = Router();

router.get('/', validate(healthCheckSchema), healthController.getHealth);

export default router;

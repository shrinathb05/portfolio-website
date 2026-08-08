import { Router } from 'express';
import healthRouter from '../modules/health/health.route';
import authRouter from '../modules/identity/auth/auth.routes';
import projectsRouter from '../modules/projects/projects.routes';
import contactRouter from '../modules/contact/contact.routes';
import contentRouter from '../modules/content/content.routes';

const router = Router();

router.use('/health', healthRouter);
router.use('/auth', authRouter);
router.use('/projects', projectsRouter);
router.use('/contact', contactRouter);
router.use('/content', contentRouter);

export default router;

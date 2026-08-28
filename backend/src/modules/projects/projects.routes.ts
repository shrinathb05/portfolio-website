import { Router } from 'express';
import { projectController } from './project.controller';
import { validate } from '../../middlewares/validate.middleware';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import {
  createProjectSchema,
  updateProjectSchema,
  getProjectParamsSchema,
  listProjectsQuerySchema,
} from './project.validation';

const projectsRouter = Router();

/**
 * @route GET /api/v1/projects
 * @desc List projects with pagination and filtering
 * @access Public
 */
projectsRouter.get('/', validate(listProjectsQuerySchema), projectController.getProjects);

/**
 * @route GET /api/v1/projects/:id
 * @desc Get project details by ID or slug
 * @access Public
 */
projectsRouter.get('/:id', validate(getProjectParamsSchema), projectController.getProjectById);

/**
 * @route POST /api/v1/projects
 * @desc Create a new project
 * @access Authenticated (ADMIN)
 */
projectsRouter.post(
  '/',
  authenticate,
  authorize('ADMIN'),
  validate(createProjectSchema),
  projectController.createProject,
);

/**
 * @route PUT /api/v1/projects/:id
 * @desc Update an existing project
 * @access Authenticated (ADMIN)
 */
projectsRouter.put(
  '/:id',
  authenticate,
  authorize('ADMIN'),
  validate(updateProjectSchema),
  projectController.updateProject,
);

/**
 * @route DELETE /api/v1/projects/:id
 * @desc Soft delete a project
 * @access Authenticated (ADMIN)
 */
projectsRouter.delete(
  '/:id',
  authenticate,
  authorize('ADMIN'),
  validate(getProjectParamsSchema),
  projectController.deleteProject,
);

export default projectsRouter;

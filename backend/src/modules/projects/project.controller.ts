import { Request, Response } from 'express';
import { projectService, ProjectService } from './project.service';
import { ApiResponse } from '../../utils/ApiResponse';
import { asyncHandler } from '../../utils/AsyncHandler';

/**
 * Controller handling HTTP requests for Portfolio Projects.
 * Delegates all business operations to ProjectService.
 */
export class ProjectController {
  private readonly service: ProjectService;

  constructor(service: ProjectService = projectService) {
    this.service = service;
  }

  /**
   * Retrieves a paginated list of projects with filter/search options.
   * GET /api/v1/projects
   */
  public getProjects = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await this.service.listProjects(req.query as any);
    ApiResponse.success(res, result, 'Projects retrieved successfully');
  });

  /**
   * Retrieves single project details by ID or slug.
   * GET /api/v1/projects/:id
   */
  public getProjectById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.service.getProjectById(id);
    ApiResponse.success(res, result, 'Project details retrieved successfully');
  });

  /**
   * Creates a new portfolio project record.
   * POST /api/v1/projects
   */
  public createProject = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await this.service.createProject(req.body);
    ApiResponse.created(res, result, 'Project created successfully');
  });

  /**
   * Updates an existing project record by ID.
   * PUT /api/v1/projects/:id
   */
  public updateProject = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.service.updateProject(id, req.body);
    ApiResponse.success(res, result, 'Project updated successfully');
  });

  /**
   * Soft deletes a project record by ID.
   * DELETE /api/v1/projects/:id
   */
  public deleteProject = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    await this.service.deleteProject(id);
    ApiResponse.success(res, null, 'Project deleted successfully');
  });
}

export const projectController = new ProjectController();

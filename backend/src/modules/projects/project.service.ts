import { projectRepository, ProjectRepository } from './project.repository';
import { ProjectEntity } from './project.entity';
import {
  CreateProjectDto,
  UpdateProjectDto,
  ProjectResponseDto,
  ProjectListResponseDto,
} from './project.dto';
import { IProjectFilterOptions, IPaginationMeta } from './projects.types';
import { PROJECT_ERROR_MESSAGES, PROJECT_DEFAULTS } from './projects.constants';
import { toProjectResponseDto, toProjectListResponseDto } from './project.mapper';
import { AppError } from '../../exceptions/AppError';
import { prisma } from '../../lib/prisma';

export class ProjectService {
  private readonly projectRepo: ProjectRepository;

  constructor(repo: ProjectRepository = projectRepository) {
    this.projectRepo = repo;
  }

  /**
   * Generates a URL-friendly slug from a title string.
   */
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /**
   * Generates a unique slug, avoiding collisions with active projects.
   */
  private async getUniqueSlug(title: string, currentProjectId?: string): Promise<string> {
    const baseSlug = this.generateSlug(title);
    let candidateSlug = baseSlug;

    for (let counter = 0; counter < 1000; counter++) {
      candidateSlug = counter === 0 ? baseSlug : `${baseSlug}-${counter}`;
      const existing = await this.projectRepo.findBySlug(candidateSlug);
      if (!existing || existing.id === currentProjectId) {
        return candidateSlug;
      }
    }

    return `${baseSlug}-${Date.now()}`;
  }

  /**
   * Creates a new portfolio project.
   */
  public async createProject(dto: CreateProjectDto): Promise<ProjectResponseDto> {
    const slug = await this.getUniqueSlug(dto.title);

    if (dto.technologyIds && dto.technologyIds.length > 0) {
      const validTechCount = await prisma.technology.count({
        where: {
          id: { in: dto.technologyIds },
          deletedAt: null,
        },
      });

      if (validTechCount !== dto.technologyIds.length) {
        throw AppError.badRequest(PROJECT_ERROR_MESSAGES.INVALID_TECHNOLOGY);
      }
    }

    const createdProject = await this.projectRepo.create({
      title: dto.title,
      slug,
      summary: dto.summary || null,
      description: dto.description,
      featuredImage: dto.featuredImage || null,
      demoUrl: dto.demoUrl || null,
      githubUrl: dto.githubUrl || null,
      isFeatured: dto.isFeatured ?? false,
      isPublished: dto.isPublished ?? true,
      order: dto.order ?? 0,
      startDate: dto.startDate ? new Date(dto.startDate) : null,
      endDate: dto.endDate ? new Date(dto.endDate) : null,
    });

    if (dto.technologyIds && dto.technologyIds.length > 0) {
      await this.projectRepo.syncProjectTechnologies(createdProject.id, dto.technologyIds);
    }

    if (dto.images && dto.images.length > 0) {
      await this.projectRepo.syncProjectImages(createdProject.id, dto.images);
    }

    const fullProject = await this.projectRepo.findProjectWithRelations(createdProject.id);
    if (!fullProject) {
      throw AppError.internal('Failed to retrieve created project details');
    }

    return toProjectResponseDto(new ProjectEntity(fullProject));
  }

  /**
   * Retrieves a single project by UUID or slug.
   */
  public async getProjectById(idOrSlug: string): Promise<ProjectResponseDto> {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
    let project = isUuid ? await this.projectRepo.findProjectWithRelations(idOrSlug) : null;

    if (!project) {
      project = await this.projectRepo.findBySlug(idOrSlug);
    }

    if (!project || project.deletedAt !== null) {
      throw AppError.notFound(PROJECT_ERROR_MESSAGES.NOT_FOUND);
    }

    return toProjectResponseDto(new ProjectEntity(project));
  }

  /**
   * Lists projects matching filter options with pagination.
   */
  public async listProjects(options: IProjectFilterOptions): Promise<ProjectListResponseDto> {
    const page = options.page && options.page > 0 ? options.page : PROJECT_DEFAULTS.DEFAULT_PAGE;
    const limit =
      options.limit && options.limit > 0
        ? Math.min(options.limit, PROJECT_DEFAULTS.MAX_LIMIT)
        : PROJECT_DEFAULTS.DEFAULT_LIMIT;

    const filterOptions: IProjectFilterOptions = {
      ...options,
      page,
      limit,
    };

    const { items, total } = await this.projectRepo.findProjectsFiltered(filterOptions);
    const totalPages = Math.ceil(total / limit) || 1;

    const pagination: IPaginationMeta = {
      page,
      limit,
      totalItems: total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };

    const entities = items.map((item) => new ProjectEntity(item));
    return toProjectListResponseDto(entities, pagination);
  }

  /**
   * Updates an existing project by ID.
   */
  public async updateProject(id: string, dto: UpdateProjectDto): Promise<ProjectResponseDto> {
    const existing = await this.projectRepo.findProjectWithRelations(id);
    if (!existing || existing.deletedAt !== null) {
      throw AppError.notFound(PROJECT_ERROR_MESSAGES.NOT_FOUND);
    }

    let slug = existing.slug;
    if (dto.title && dto.title !== existing.title) {
      slug = await this.getUniqueSlug(dto.title, id);
    }

    if (dto.technologyIds) {
      if (dto.technologyIds.length > 0) {
        const validTechCount = await prisma.technology.count({
          where: {
            id: { in: dto.technologyIds },
            deletedAt: null,
          },
        });

        if (validTechCount !== dto.technologyIds.length) {
          throw AppError.badRequest(PROJECT_ERROR_MESSAGES.INVALID_TECHNOLOGY);
        }
      }
      await this.projectRepo.syncProjectTechnologies(id, dto.technologyIds);
    }

    if (dto.images) {
      await this.projectRepo.syncProjectImages(id, dto.images);
    }

    const updateData: Record<string, unknown> = { slug };

    if (dto.title !== undefined) updateData.title = dto.title;
    if (dto.summary !== undefined) updateData.summary = dto.summary;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.featuredImage !== undefined) updateData.featuredImage = dto.featuredImage;
    if (dto.demoUrl !== undefined) updateData.demoUrl = dto.demoUrl;
    if (dto.githubUrl !== undefined) updateData.githubUrl = dto.githubUrl;
    if (dto.isFeatured !== undefined) updateData.isFeatured = dto.isFeatured;
    if (dto.isPublished !== undefined) updateData.isPublished = dto.isPublished;
    if (dto.order !== undefined) updateData.order = dto.order;
    if (dto.startDate !== undefined)
      updateData.startDate = dto.startDate ? new Date(dto.startDate) : null;
    if (dto.endDate !== undefined) updateData.endDate = dto.endDate ? new Date(dto.endDate) : null;

    await this.projectRepo.update(id, updateData);

    const updatedProject = await this.projectRepo.findProjectWithRelations(id);
    if (!updatedProject) {
      throw AppError.notFound(PROJECT_ERROR_MESSAGES.NOT_FOUND);
    }

    return toProjectResponseDto(new ProjectEntity(updatedProject));
  }

  /**
   * Soft deletes a project by ID.
   */
  public async deleteProject(id: string): Promise<void> {
    const existing = await this.projectRepo.findById(id);
    if (!existing) {
      throw AppError.notFound(PROJECT_ERROR_MESSAGES.NOT_FOUND);
    }

    await this.projectRepo.delete(id, { softDelete: true });
  }
}

export const projectService = new ProjectService();

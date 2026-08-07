import { BaseRepository } from '../../shared/database/BaseRepository';
import { Project, Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma';
import { IProjectRepository } from './project.repository.interface';
import { ProjectWithRelations, IProjectFilterOptions } from './projects.types';

export class ProjectRepository
  extends BaseRepository<
    Project,
    Prisma.ProjectCreateInput,
    Prisma.ProjectUpdateInput,
    Prisma.ProjectWhereInput,
    Prisma.ProjectSelect,
    Prisma.ProjectInclude
  >
  implements IProjectRepository
{
  private static readonly defaultInclude = {
    images: {
      orderBy: { order: 'asc' as const },
    },
    technologies: {
      include: {
        technology: true,
      },
    },
  };

  constructor() {
    super(prisma.project as any, true);
  }

  /**
   * Finds a project by unique slug with relations.
   */
  public async findBySlug(slug: string): Promise<ProjectWithRelations | null> {
    return prisma.project.findFirst({
      where: {
        slug,
        deletedAt: null,
      },
      include: ProjectRepository.defaultInclude,
    }) as unknown as ProjectWithRelations | null;
  }

  /**
   * Finds a project by ID with all relations.
   */
  public async findProjectWithRelations(id: string): Promise<ProjectWithRelations | null> {
    return prisma.project.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: ProjectRepository.defaultInclude,
    }) as unknown as ProjectWithRelations | null;
  }

  /**
   * Finds projects with filtering, pagination, search, and sorting.
   */
  public async findProjectsFiltered(options: IProjectFilterOptions): Promise<{
    items: ProjectWithRelations[];
    total: number;
  }> {
    const page = options.page ?? 1;
    const limit = options.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: Prisma.ProjectWhereInput = {
      deletedAt: null,
    };

    if (options.isPublished !== undefined) {
      where.isPublished = options.isPublished;
    }

    if (options.isFeatured !== undefined) {
      where.isFeatured = options.isFeatured;
    }

    if (options.search) {
      where.OR = [
        { title: { contains: options.search, mode: 'insensitive' } },
        { description: { contains: options.search, mode: 'insensitive' } },
        { summary: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    if (options.technologyId) {
      where.technologies = {
        some: {
          technologyId: options.technologyId,
        },
      };
    } else if (options.technologySlug) {
      where.technologies = {
        some: {
          technology: {
            slug: options.technologySlug,
          },
        },
      };
    }

    const sortBy = options.sortBy ?? 'createdAt';
    const sortOrder = options.sortOrder ?? 'desc';
    const orderBy = { [sortBy]: sortOrder };

    const [items, total] = await Promise.all([
      prisma.project.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: ProjectRepository.defaultInclude,
      }) as unknown as Promise<ProjectWithRelations[]>,
      prisma.project.count({ where }),
    ]);

    return { items, total };
  }

  /**
   * Syncs technology associations for a project.
   */
  public async syncProjectTechnologies(projectId: string, technologyIds: string[]): Promise<void> {
    await prisma.$transaction([
      prisma.projectTechnology.deleteMany({
        where: { projectId },
      }),
      prisma.projectTechnology.createMany({
        data: technologyIds.map((techId) => ({
          projectId,
          technologyId: techId,
        })),
      }),
    ]);
  }

  /**
   * Syncs image records for a project.
   */
  public async syncProjectImages(
    projectId: string,
    images: Array<{ url: string; caption?: string; order?: number }>,
  ): Promise<void> {
    await prisma.$transaction([
      prisma.projectImage.deleteMany({
        where: { projectId },
      }),
      prisma.projectImage.createMany({
        data: images.map((img, idx) => ({
          projectId,
          url: img.url,
          caption: img.caption || null,
          order: img.order ?? idx,
        })),
      }),
    ]);
  }
}

export const projectRepository = new ProjectRepository();

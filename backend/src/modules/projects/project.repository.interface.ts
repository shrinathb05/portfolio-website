import { Project, Prisma } from '@prisma/client';
import { IBaseRepository } from '../../shared/database/Repository.interface';
import { ProjectWithRelations, IProjectFilterOptions } from './projects.types';

export interface IProjectRepository extends IBaseRepository<
  Project,
  Prisma.ProjectCreateInput,
  Prisma.ProjectUpdateInput,
  Prisma.ProjectWhereInput,
  Prisma.ProjectSelect,
  Prisma.ProjectInclude
> {
  findBySlug(slug: string): Promise<ProjectWithRelations | null>;
  findProjectWithRelations(id: string): Promise<ProjectWithRelations | null>;
  findProjectsFiltered(options: IProjectFilterOptions): Promise<{
    items: ProjectWithRelations[];
    total: number;
  }>;
  syncProjectTechnologies(projectId: string, technologyIds: string[]): Promise<void>;
  syncProjectImages(
    projectId: string,
    images: Array<{ url: string; caption?: string; order?: number }>,
  ): Promise<void>;
}

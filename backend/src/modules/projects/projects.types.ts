import { Project, ProjectImage, Technology, ProjectTechnology } from '@prisma/client';

/**
 * Project entity with populated relations included.
 */
export type ProjectWithRelations = Project & {
  images?: ProjectImage[];
  technologies?: (ProjectTechnology & {
    technology: Technology;
  })[];
};

/**
 * Filter options for querying projects.
 */
export interface IProjectFilterOptions {
  search?: string;
  isPublished?: boolean;
  isFeatured?: boolean;
  technologyId?: string;
  technologySlug?: string;
  page?: number;
  limit?: number;
  sortBy?: 'createdAt' | 'title' | 'order' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
}

/**
 * Pagination metadata.
 */
export interface IPaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

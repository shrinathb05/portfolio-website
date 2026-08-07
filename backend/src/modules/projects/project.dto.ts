import { IPaginationMeta } from './projects.types';

/**
 * Image input structure for project creation and updates.
 */
export interface ProjectImageInputDto {
  url: string;
  caption?: string;
  order?: number;
}

/**
 * DTO payload for creating a new project.
 */
export interface CreateProjectDto {
  title: string;
  summary?: string;
  description: string;
  featuredImage?: string;
  demoUrl?: string;
  githubUrl?: string;
  isFeatured?: boolean;
  isPublished?: boolean;
  order?: number;
  startDate?: string | Date;
  endDate?: string | Date;
  technologyIds?: string[];
  images?: ProjectImageInputDto[];
}

/**
 * DTO payload for updating an existing project.
 */
export interface UpdateProjectDto {
  title?: string;
  summary?: string;
  description?: string;
  featuredImage?: string;
  demoUrl?: string;
  githubUrl?: string;
  isFeatured?: boolean;
  isPublished?: boolean;
  order?: number;
  startDate?: string | Date | null;
  endDate?: string | Date | null;
  technologyIds?: string[];
  images?: ProjectImageInputDto[];
}

/**
 * DTO contract for project responses returned by the API.
 */
export interface ProjectResponseDto {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  description: string;
  featuredImage: string | null;
  demoUrl: string | null;
  githubUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
  images: Array<{
    id: string;
    url: string;
    caption: string | null;
    order: number;
  }>;
  technologies: Array<{
    id: string;
    name: string;
    slug: string;
    icon: string | null;
    color: string | null;
  }>;
}

/**
 * DTO for paginated project list response.
 */
export interface ProjectListResponseDto {
  items: ProjectResponseDto[];
  pagination: IPaginationMeta;
}

import { ProjectEntity } from './project.entity';
import { ProjectResponseDto, ProjectListResponseDto } from './project.dto';
import { IPaginationMeta } from './projects.types';

/**
 * Transforms a ProjectEntity object into a ProjectResponseDto payload.
 *
 * @param entity - The ProjectEntity domain model instance.
 * @returns Standardized ProjectResponseDto object.
 */
export function toProjectResponseDto(entity: ProjectEntity): ProjectResponseDto {
  return {
    id: entity.id,
    title: entity.title,
    slug: entity.slug,
    summary: entity.summary,
    description: entity.description,
    featuredImage: entity.featuredImage,
    demoUrl: entity.demoUrl,
    githubUrl: entity.githubUrl,
    isFeatured: entity.isFeatured,
    isPublished: entity.isPublished,
    order: entity.order,
    startDate: entity.startDate ? entity.startDate.toISOString() : null,
    endDate: entity.endDate ? entity.endDate.toISOString() : null,
    createdAt: entity.createdAt.toISOString(),
    updatedAt: entity.updatedAt.toISOString(),
    images: entity.images.map((img) => ({
      id: img.id,
      url: img.url,
      caption: img.caption ?? null,
      order: img.order,
    })),
    technologies: entity.technologies.map((tech) => ({
      id: tech.id,
      name: tech.name,
      slug: tech.slug,
      icon: tech.icon ?? null,
      color: tech.color ?? null,
    })),
  };
}

/**
 * Transforms an array of ProjectEntity instances and pagination metadata into a ProjectListResponseDto.
 *
 * @param entities - Array of ProjectEntity instances.
 * @param pagination - Pagination metadata object.
 * @returns Standardized ProjectListResponseDto object.
 */
export function toProjectListResponseDto(
  entities: ProjectEntity[],
  pagination: IPaginationMeta,
): ProjectListResponseDto {
  return {
    items: entities.map(toProjectResponseDto),
    pagination,
  };
}

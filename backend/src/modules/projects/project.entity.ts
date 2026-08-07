import { ProjectWithRelations } from './projects.types';

/**
 * Domain entity representing a Portfolio Project.
 * Encapsulates core business attributes and domain methods.
 */
export class ProjectEntity {
  public readonly id: string;
  public readonly title: string;
  public readonly slug: string;
  public readonly summary: string | null;
  public readonly description: string;
  public readonly featuredImage: string | null;
  public readonly demoUrl: string | null;
  public readonly githubUrl: string | null;
  public readonly isFeatured: boolean;
  public readonly isPublished: boolean;
  public readonly order: number;
  public readonly startDate: Date | null;
  public readonly endDate: Date | null;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;
  public readonly deletedAt: Date | null;

  public readonly images: Array<{
    id: string;
    url: string;
    caption?: string | null;
    order: number;
  }>;
  public readonly technologies: Array<{
    id: string;
    name: string;
    slug: string;
    icon?: string | null;
    color?: string | null;
  }>;

  constructor(data: ProjectWithRelations) {
    this.id = data.id;
    this.title = data.title;
    this.slug = data.slug;
    this.summary = data.summary ?? null;
    this.description = data.description;
    this.featuredImage = data.featuredImage ?? null;
    this.demoUrl = data.demoUrl ?? null;
    this.githubUrl = data.githubUrl ?? null;
    this.isFeatured = data.isFeatured;
    this.isPublished = data.isPublished;
    this.order = data.order;
    this.startDate = data.startDate ? new Date(data.startDate) : null;
    this.endDate = data.endDate ? new Date(data.endDate) : null;
    this.createdAt = new Date(data.createdAt);
    this.updatedAt = new Date(data.updatedAt);
    this.deletedAt = data.deletedAt ? new Date(data.deletedAt) : null;

    this.images = data.images
      ? data.images.map((img) => ({
          id: img.id,
          url: img.url,
          caption: img.caption,
          order: img.order,
        }))
      : [];

    this.technologies = data.technologies
      ? data.technologies.map((pt) => ({
          id: pt.technology.id,
          name: pt.technology.name,
          slug: pt.technology.slug,
          icon: pt.technology.icon,
          color: pt.technology.color,
        }))
      : [];
  }

  /**
   * Helper getter checking if project is soft-deleted.
   */
  public get isDeleted(): boolean {
    return this.deletedAt !== null;
  }
}

import { z } from 'zod';
import { IValidationSchema } from '../../middlewares/validate.middleware';

const projectImageSchema = z.object({
  url: z.string().url({ message: 'Image URL must be a valid URL string' }),
  caption: z.string().max(255, { message: 'Caption cannot exceed 255 characters' }).optional(),
  order: z.number().int().min(0).optional().default(0),
});

/**
 * Validation schema for POST /api/v1/projects
 */
export const createProjectSchema: IValidationSchema = {
  body: z.object({
    title: z
      .string()
      .min(2, { message: 'Title must be at least 2 characters long' })
      .max(255, { message: 'Title cannot exceed 255 characters' }),
    summary: z.string().max(500, { message: 'Summary cannot exceed 500 characters' }).optional(),
    description: z.string().min(5, { message: 'Description must be at least 5 characters long' }),
    featuredImage: z
      .string()
      .url({ message: 'Featured image must be a valid URL' })
      .optional()
      .or(z.literal('')),
    demoUrl: z
      .string()
      .url({ message: 'Demo URL must be a valid URL' })
      .optional()
      .or(z.literal('')),
    githubUrl: z
      .string()
      .url({ message: 'GitHub URL must be a valid URL' })
      .optional()
      .or(z.literal('')),
    isFeatured: z.boolean().optional().default(false),
    isPublished: z.boolean().optional().default(true),
    order: z.number().int().optional().default(0),
    startDate: z
      .string()
      .datetime({ message: 'Start date must be a valid ISO datetime string' })
      .optional()
      .or(z.literal('')),
    endDate: z
      .string()
      .datetime({ message: 'End date must be a valid ISO datetime string' })
      .optional()
      .or(z.literal('')),
    technologyIds: z
      .array(z.string().uuid({ message: 'Technology ID must be a valid UUID' }))
      .optional()
      .default([]),
    images: z.array(projectImageSchema).optional().default([]),
  }),
};

/**
 * Validation schema for PUT /api/v1/projects/:id
 */
export const updateProjectSchema: IValidationSchema = {
  params: z.object({
    id: z.string().min(1, { message: 'Project ID parameter is required' }),
  }),
  body: z.object({
    title: z.string().min(2).max(255).optional(),
    summary: z.string().max(500).optional().nullable(),
    description: z.string().min(5).optional(),
    featuredImage: z.string().url().optional().nullable().or(z.literal('')),
    demoUrl: z.string().url().optional().nullable().or(z.literal('')),
    githubUrl: z.string().url().optional().nullable().or(z.literal('')),
    isFeatured: z.boolean().optional(),
    isPublished: z.boolean().optional(),
    order: z.number().int().optional(),
    startDate: z.string().datetime().optional().nullable().or(z.literal('')),
    endDate: z.string().datetime().optional().nullable().or(z.literal('')),
    technologyIds: z.array(z.string().uuid()).optional(),
    images: z.array(projectImageSchema).optional(),
  }),
};

/**
 * Validation schema for GET /api/v1/projects/:id & DELETE /api/v1/projects/:id
 */
export const getProjectParamsSchema: IValidationSchema = {
  params: z.object({
    id: z.string().min(1, { message: 'Project ID or slug is required' }),
  }),
};

/**
 * Validation schema for GET /api/v1/projects list query params
 */
export const listProjectsQuerySchema: IValidationSchema = {
  query: z.object({
    page: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 1)),
    limit: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 10)),
    search: z.string().optional(),
    isPublished: z
      .string()
      .optional()
      .transform((val) => (val !== undefined ? val === 'true' : undefined)),
    isFeatured: z
      .string()
      .optional()
      .transform((val) => (val !== undefined ? val === 'true' : undefined)),
    technologyId: z.string().optional(),
    technologySlug: z.string().optional(),
    sortBy: z.enum(['createdAt', 'title', 'order', 'updatedAt']).optional().default('createdAt'),
    sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
  }),
};

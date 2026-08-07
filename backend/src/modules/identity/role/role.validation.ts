import { z } from 'zod';

/**
 * Zod schema for validating role creation payloads.
 */
export const createRoleSchema = {
  body: z.object({
    name: z
      .string({ required_error: 'Role name is required' })
      .min(2, 'Role name must be at least 2 characters')
      .max(50, 'Role name cannot exceed 50 characters')
      .toUpperCase()
      .trim(),
    description: z.string().max(255).optional().nullable(),
  }),
};

/**
 * Zod schema for validating role update payloads.
 */
export const updateRoleSchema = {
  params: z.object({
    id: z.string().uuid('Role ID must be a valid UUID'),
  }),
  body: z.object({
    name: z.string().min(2).max(50).toUpperCase().trim().optional(),
    description: z.string().max(255).optional().nullable(),
  }),
};

/**
 * Zod schema for validating single role UUID path parameters.
 */
export const roleIdParamSchema = {
  params: z.object({
    id: z.string().uuid('Role ID must be a valid UUID'),
  }),
};

/**
 * Zod schema for validating role query parameters.
 */
export const roleQuerySchema = {
  query: z.object({
    search: z.string().optional(),
  }),
};

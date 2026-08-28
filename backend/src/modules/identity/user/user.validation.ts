import { z } from 'zod';
import { USER_CONSTANTS } from './user.constants';

/**
 * Zod schema for validating user creation payloads.
 */
export const createUserSchema = {
  body: z.object({
    email: z
      .string({ required_error: 'Email is required' })
      .email('Invalid email address format')
      .max(255, 'Email cannot exceed 255 characters')
      .toLowerCase()
      .trim(),
    password: z
      .string({ required_error: 'Password is required' })
      .min(
        USER_CONSTANTS.MIN_PASSWORD_LENGTH,
        `Password must be at least ${USER_CONSTANTS.MIN_PASSWORD_LENGTH} characters`,
      )
      .max(
        USER_CONSTANTS.MAX_PASSWORD_LENGTH,
        `Password cannot exceed ${USER_CONSTANTS.MAX_PASSWORD_LENGTH} characters`,
      ),
    firstName: z.string().max(100).optional().nullable(),
    lastName: z.string().max(100).optional().nullable(),
    roleId: z.string().uuid('Role ID must be a valid UUID'),
    isActive: z.boolean().optional().default(true),
  }),
};

/**
 * Zod schema for validating user update payloads.
 */
export const updateUserSchema = {
  params: z.object({
    id: z.string().uuid('User ID must be a valid UUID'),
  }),
  body: z.object({
    firstName: z.string().max(100).optional().nullable(),
    lastName: z.string().max(100).optional().nullable(),
    roleId: z.string().uuid('Role ID must be a valid UUID').optional(),
    isActive: z.boolean().optional(),
  }),
};

/**
 * Zod schema for validating user search and pagination query parameters.
 */
export const userQuerySchema = {
  query: z.object({
    page: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 1)),
    limit: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : USER_CONSTANTS.DEFAULT_PAGE_SIZE)),
    roleId: z.string().uuid().optional(),
    isActive: z
      .string()
      .optional()
      .transform((val) => (val === undefined ? undefined : val === 'true')),
    search: z.string().optional(),
  }),
};

/**
 * Zod schema for validating single user UUID path parameters.
 */
export const userIdParamSchema = {
  params: z.object({
    id: z.string().uuid('User ID must be a valid UUID'),
  }),
};

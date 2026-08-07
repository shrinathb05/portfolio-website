import { z } from 'zod';
import { passwordComplexitySchema } from '../password/password.validation';

/**
 * Zod validation schema for user registration requests.
 */
export const registerSchema = z.object({
  email: z
    .string({ required_error: 'Email address is required' })
    .email('Invalid email address format')
    .max(255, 'Email address must not exceed 255 characters')
    .trim()
    .toLowerCase(),
  password: passwordComplexitySchema,
  firstName: z.string().max(100, 'First name must not exceed 100 characters').trim().optional(),
  lastName: z.string().max(100, 'Last name must not exceed 100 characters').trim().optional(),
  roleId: z.string().uuid('Invalid role ID format').optional(),
});

/**
 * Zod validation schema for user login requests.
 */
export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email address is required' })
    .email('Invalid email address format')
    .trim()
    .toLowerCase(),
  password: z.string({ required_error: 'Password is required' }).min(1, 'Password cannot be empty'),
});

/**
 * Zod validation schema for token refresh rotation requests.
 */
export const refreshTokenSchema = z.object({
  refreshToken: z
    .string({ required_error: 'Refresh token is required' })
    .min(1, 'Refresh token cannot be empty'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;

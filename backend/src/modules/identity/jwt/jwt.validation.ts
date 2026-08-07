import { z } from 'zod';

/**
 * Zod schema for validating raw JWT token string format.
 */
export const jwtTokenStringSchema = z
  .string({ required_error: 'JWT token string is required' })
  .regex(/^[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*$/, 'Invalid JWT token format');

/**
 * Zod schema for validating Access Token Payload claims.
 */
export const jwtAccessPayloadSchema = z.object({
  sub: z.string().uuid('Subject must be a valid user UUID'),
  email: z.string().email('Email claim must be a valid email address'),
  role: z.string().min(1, 'Role claim is required'),
  sessionId: z.string().uuid('Session ID must be a valid UUID').optional(),
});

/**
 * Zod schema for validating Refresh Token Payload claims.
 */
export const jwtRefreshPayloadSchema = z.object({
  sub: z.string().uuid('Subject must be a valid user UUID'),
  sessionId: z.string().uuid('Session ID must be a valid UUID'),
  tokenVersion: z.number().int().nonnegative().optional(),
});

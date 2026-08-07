import { z } from 'zod';
import { createUserSchema, updateUserSchema, userQuerySchema } from './user.validation';

/**
 * Payload required to create a new User entity.
 */
export type CreateUserDto = z.infer<typeof createUserSchema.body>;

/**
 * Payload allowed when updating an existing User entity.
 */
export type UpdateUserDto = z.infer<typeof updateUserSchema.body>;

/**
 * Filter and pagination query parameters for listing users.
 */
export type UserQueryDto = z.infer<typeof userQuerySchema.query>;

/**
 * Clean User Response DTO contract returned to API consumers.
 * Password and internal tokens are explicitly excluded.
 */
export interface UserResponseDto {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  fullName: string;
  isActive: boolean;
  roleId: string;
  roleName?: string;
  createdAt: Date;
  updatedAt: Date;
}

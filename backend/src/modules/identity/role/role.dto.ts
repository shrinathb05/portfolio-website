import { z } from 'zod';
import { createRoleSchema, updateRoleSchema, roleQuerySchema } from './role.validation';

/**
 * Payload required to create a new Role entity.
 */
export type CreateRoleDto = z.infer<typeof createRoleSchema.body>;

/**
 * Payload allowed when updating an existing Role entity.
 */
export type UpdateRoleDto = z.infer<typeof updateRoleSchema.body>;

/**
 * Filter query parameters for listing roles.
 */
export type RoleQueryDto = z.infer<typeof roleQuerySchema.query>;

/**
 * Clean Role Response DTO contract returned to API consumers.
 */
export interface RoleResponseDto {
  id: string;
  name: string;
  description: string | null;
  isSystemRole: boolean;
  userCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

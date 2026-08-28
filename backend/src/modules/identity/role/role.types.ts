import { Role } from '@prisma/client';
import { RoleResponseDto, CreateRoleDto, UpdateRoleDto, RoleQueryDto } from './role.dto';

export type { RoleResponseDto, CreateRoleDto, UpdateRoleDto, RoleQueryDto };

/**
 * System Permission Scope Enum / Union
 */
export type PermissionScope =
  | 'projects:read'
  | 'projects:write'
  | 'projects:delete'
  | 'blog:read'
  | 'blog:write'
  | 'blog:delete'
  | 'users:read'
  | 'users:write'
  | 'users:delete'
  | 'admin:full';

/**
 * Interface representing Role domain entity attributes.
 */
export interface IRoleDomainAttributes extends Role {
  isSystemRole: boolean;
}

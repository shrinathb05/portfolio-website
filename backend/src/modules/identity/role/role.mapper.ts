import { Role, User } from '@prisma/client';
import { RoleResponseDto } from './role.dto';

/**
 * Transforms a raw Prisma Role database entity into a clean RoleResponseDto.
 * Computes system role flag and associated user count.
 *
 * @param role - Raw Prisma Role entity (optionally including User relation list).
 * @returns Clean RoleResponseDto object.
 */
export const toRoleResponseDto = (role: Role & { users?: User[] }): RoleResponseDto => {
  const isSystemRole = ['ADMIN', 'USER', 'GUEST'].includes(role.name.toUpperCase());

  return {
    id: role.id,
    name: role.name,
    description: role.description || null,
    isSystemRole,
    userCount: role.users ? role.users.length : undefined,
    createdAt: role.createdAt,
    updatedAt: role.updatedAt,
  };
};

/**
 * Transforms an array of Prisma Role records into a list of clean RoleResponseDto objects.
 */
export const toRoleResponseDtoList = (roles: (Role & { users?: User[] })[]): RoleResponseDto[] => {
  return roles.map(toRoleResponseDto);
};

import { User, Role } from '@prisma/client';
import { UserResponseDto } from './user.dto';

/**
 * Transforms a raw Prisma User database entity into a clean UserResponseDto.
 * Strips password hashes and computes user full name.
 *
 * @param user - Raw Prisma User entity (optionally including Role model).
 * @returns Clean UserResponseDto object.
 */
export const toUserResponseDto = (user: User & { role?: Role }): UserResponseDto => {
  const firstName = user.firstName || null;
  const lastName = user.lastName || null;
  let fullName = user.email;

  if (firstName && lastName) {
    fullName = `${firstName} ${lastName}`;
  } else if (firstName) {
    fullName = firstName;
  } else if (lastName) {
    fullName = lastName;
  }

  return {
    id: user.id,
    email: user.email,
    firstName,
    lastName,
    fullName,
    isActive: user.isActive,
    roleId: user.roleId,
    roleName: user.role?.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

/**
 * Transforms an array of Prisma User records into a list of clean UserResponseDto objects.
 */
export const toUserResponseDtoList = (users: (User & { role?: Role })[]): UserResponseDto[] => {
  return users.map(toUserResponseDto);
};

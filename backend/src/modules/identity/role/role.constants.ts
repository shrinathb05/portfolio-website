/**
 * Identity Module - Role Domain Constants Definitions
 */

export const SYSTEM_ROLES = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  GUEST: 'GUEST',
} as const;

export const DEFAULT_ROLE_DESCRIPTIONS = {
  ADMIN: 'Platform System Administrator with full read/write privileges',
  USER: 'Registered Platform User with standard interactive access',
  GUEST: 'Public Anonymous Guest with read-only access',
} as const;

export const ROLE_ERROR_MESSAGES = {
  NOT_FOUND: 'Role with specified ID does not exist',
  NAME_ALREADY_EXISTS: 'Role with specified name already exists',
  CANNOT_DELETE_SYSTEM_ROLE: 'Default system roles (ADMIN, USER, GUEST) cannot be deleted',
  CANNOT_MODIFY_SYSTEM_ROLE_NAME: 'System role names cannot be renamed',
} as const;

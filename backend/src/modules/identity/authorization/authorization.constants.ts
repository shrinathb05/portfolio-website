/**
 * Core System Role Enums / Names
 */
export const ROLE_NAMES = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  GUEST: 'GUEST',
} as const;

/**
 * Role hierarchy rank ordering (higher rank number inherits privileges of lower ranks).
 */
export const ROLE_HIERARCHY: Record<string, number> = {
  ADMIN: 100,
  USER: 50,
  GUEST: 10,
};

export const AUTHORIZATION_ERROR_MESSAGES = {
  FORBIDDEN: 'Access denied: insufficient permission scope',
  ROLE_NOT_FOUND: 'Specified role is not recognized by system hierarchy',
  INVALID_CONTEXT: 'Authorization context is missing required role parameter',
} as const;

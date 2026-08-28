/**
 * Identity Module - User Domain Constants Definitions
 */

export const USER_CONSTANTS = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;

export const USER_ERROR_MESSAGES = {
  NOT_FOUND: 'User with specified ID does not exist',
  EMAIL_IN_USE: 'User with specified email address already exists',
  CANNOT_DELETE_SELF: 'Authenticated user cannot delete their own account',
} as const;

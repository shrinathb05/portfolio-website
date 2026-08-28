/**
 * Identity Module - Session Infrastructure Constants
 */

export const SESSION_CONSTANTS = {
  DEFAULT_SESSION_TTL_DAYS: 7,
  MAX_ACTIVE_SESSIONS_PER_USER: 5,
} as const;

export const SESSION_ERROR_MESSAGES = {
  NOT_FOUND: 'Session with specified ID does not exist',
  INVALID_SESSION: 'Session is invalid, expired, or revoked',
  SESSION_EXPIRED: 'Session has expired',
  SESSION_REVOKED: 'Session has been revoked',
  CANNOT_REVOKE_ACTIVE: 'Failed to revoke active session',
} as const;

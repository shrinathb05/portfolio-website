/**
 * Identity Module - JWT Infrastructure Constants
 */

export const JWT_CONSTANTS = {
  DEFAULT_ACCESS_EXPIRES_IN: '15m',
  DEFAULT_REFRESH_EXPIRES_IN: '7d',
  TOKEN_TYPE: 'Bearer',
  ALGORITHM: 'HS256' as const,
} as const;

export const JWT_ERROR_MESSAGES = {
  INVALID_TOKEN: 'Invalid or malformed JWT token',
  EXPIRED_TOKEN: 'JWT token has expired',
  MISSING_SECRET: 'JWT secret key is not configured',
  INVALID_PAYLOAD: 'JWT token payload is missing required claims',
} as const;

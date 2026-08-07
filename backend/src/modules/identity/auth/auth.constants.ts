/**
 * Identity Module - Auth Constants & Configuration Definitions
 */

export const AUTH_CONSTANTS = {
  ACCESS_TOKEN_EXPIRATION: '15m',
  REFRESH_TOKEN_EXPIRATION: '7d',
  COOKIE_NAME_REFRESH_TOKEN: 'refresh_token',
  TOKEN_BEARER_PREFIX: 'Bearer ',
  SALT_ROUNDS: 12,
} as const;

export const AUTH_ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  UNAUTHORIZED: 'Authentication token is missing or invalid',
  TOKEN_EXPIRED: 'Authentication token has expired',
  REFRESH_TOKEN_INVALID: 'Invalid, expired, or revoked refresh token',
  EMAIL_ALREADY_EXISTS: 'User with this email address already exists',
  ACCOUNT_DISABLED: 'User account is deactivated or suspended',
  INVALID_SESSION: 'Login session is invalid or revoked',
} as const;

export const AUTH_ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  REFRESH: '/refresh',
  LOGOUT: '/logout',
  ME: '/me',
} as const;

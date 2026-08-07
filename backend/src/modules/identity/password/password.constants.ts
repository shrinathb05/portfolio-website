/**
 * Identity Module - Password Security Constants & Regex Definitions
 */

export const PASSWORD_CONSTANTS = {
  MIN_LENGTH: 8,
  MAX_LENGTH: 128,
  SALT_ROUNDS: 12,
  DEFAULT_TEMP_PASSWORD_LENGTH: 16,
} as const;

/**
 * Regular expressions for password strength validation
 */
export const PASSWORD_REGEX = {
  UPPERCASE: /[A-Z]/,
  LOWERCASE: /[a-z]/,
  NUMBER: /[0-9]/,
  SPECIAL_CHAR: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
} as const;

export const PASSWORD_ERROR_MESSAGES = {
  TOO_SHORT: `Password must be at least ${PASSWORD_CONSTANTS.MIN_LENGTH} characters long`,
  TOO_LONG: `Password cannot exceed ${PASSWORD_CONSTANTS.MAX_LENGTH} characters`,
  MISSING_UPPERCASE: 'Password must contain at least one uppercase letter',
  MISSING_LOWERCASE: 'Password must contain at least one lowercase letter',
  MISSING_NUMBER: 'Password must contain at least one number',
  MISSING_SPECIAL_CHAR: 'Password must contain at least one special character (!@#$%^&*)',
} as const;

import { z } from 'zod';
import { PASSWORD_CONSTANTS, PASSWORD_REGEX, PASSWORD_ERROR_MESSAGES } from './password.constants';

/**
 * Zod schema enforcing strong password complexity rules.
 */
export const passwordSchema = z
  .string({ required_error: 'Password is required' })
  .min(PASSWORD_CONSTANTS.MIN_LENGTH, PASSWORD_ERROR_MESSAGES.TOO_SHORT)
  .max(PASSWORD_CONSTANTS.MAX_LENGTH, PASSWORD_ERROR_MESSAGES.TOO_LONG)
  .refine((val) => PASSWORD_REGEX.UPPERCASE.test(val), PASSWORD_ERROR_MESSAGES.MISSING_UPPERCASE)
  .refine((val) => PASSWORD_REGEX.LOWERCASE.test(val), PASSWORD_ERROR_MESSAGES.MISSING_LOWERCASE)
  .refine((val) => PASSWORD_REGEX.NUMBER.test(val), PASSWORD_ERROR_MESSAGES.MISSING_NUMBER)
  .refine(
    (val) => PASSWORD_REGEX.SPECIAL_CHAR.test(val),
    PASSWORD_ERROR_MESSAGES.MISSING_SPECIAL_CHAR,
  );

export const passwordComplexitySchema = passwordSchema;

/**
 * Zod validation container schema for request payloads containing password field.
 */
export const passwordValidationSchema = {
  body: z.object({
    password: passwordSchema,
  }),
};

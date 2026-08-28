import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { PASSWORD_CONSTANTS, PASSWORD_REGEX, PASSWORD_ERROR_MESSAGES } from './password.constants';
import { IPasswordStrengthResult, ITempPasswordOptions } from './password.types';
import { passwordSchema } from './password.validation';

/**
 * PasswordService encapsulating reusable password hashing, verification,
 * strength validation, and temporary password generation.
 */
export class PasswordService {
  private readonly saltRounds: number;

  /**
   * @param saltRounds - Cost factor for bcrypt hashing (defaults to PASSWORD_CONSTANTS.SALT_ROUNDS).
   */
  constructor(saltRounds: number = PASSWORD_CONSTANTS.SALT_ROUNDS) {
    this.saltRounds = saltRounds;
  }

  /**
   * Hashes a plaintext password using bcrypt with configured salt rounds.
   *
   * @param password - Plaintext password to hash.
   * @returns Promise<string> Bcrypt hashed password string.
   */
  public async hash(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }

  /**
   * Compares a plaintext password against a stored bcrypt hash.
   *
   * @param password - Plaintext password input.
   * @param hash - Stored bcrypt hash string.
   * @returns Promise<boolean> True if password matches hash, false otherwise.
   */
  public async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  /**
   * Evaluates password complexity and returns structured strength feedback.
   *
   * @param password - Password string to evaluate.
   * @returns IPasswordStrengthResult Detailed strength breakdown and validation status.
   */
  public validateStrength(password: string): IPasswordStrengthResult {
    const errors: string[] = [];
    const hasMinLength = password.length >= PASSWORD_CONSTANTS.MIN_LENGTH;
    const hasUppercase = PASSWORD_REGEX.UPPERCASE.test(password);
    const hasLowercase = PASSWORD_REGEX.LOWERCASE.test(password);
    const hasNumber = PASSWORD_REGEX.NUMBER.test(password);
    const hasSpecialChar = PASSWORD_REGEX.SPECIAL_CHAR.test(password);

    if (!hasMinLength) errors.push(PASSWORD_ERROR_MESSAGES.TOO_SHORT);
    if (password.length > PASSWORD_CONSTANTS.MAX_LENGTH) {
      errors.push(PASSWORD_ERROR_MESSAGES.TOO_LONG);
    }
    if (!hasUppercase) errors.push(PASSWORD_ERROR_MESSAGES.MISSING_UPPERCASE);
    if (!hasLowercase) errors.push(PASSWORD_ERROR_MESSAGES.MISSING_LOWERCASE);
    if (!hasNumber) errors.push(PASSWORD_ERROR_MESSAGES.MISSING_NUMBER);
    if (!hasSpecialChar) errors.push(PASSWORD_ERROR_MESSAGES.MISSING_SPECIAL_CHAR);

    // Calculate strength score (0-4)
    let score = 0;
    if (hasMinLength) score += 1;
    if (hasUppercase && hasLowercase) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecialChar) score += 1;

    const validationResult = passwordSchema.safeParse(password);

    return {
      isValid: validationResult.success,
      score,
      errors,
      feedback: {
        hasMinLength,
        hasUppercase,
        hasLowercase,
        hasNumber,
        hasSpecialChar,
      },
    };
  }

  /**
   * Generates a cryptographically secure random temporary password.
   * Guaranteed to satisfy all complexity rules (uppercase, lowercase, number, special char).
   *
   * @param options - Optional configuration for length and special characters.
   * @returns string Secure temporary password.
   */
  public generateTemporaryPassword(options?: ITempPasswordOptions): string {
    const length =
      options?.length && options.length >= PASSWORD_CONSTANTS.MIN_LENGTH
        ? options.length
        : PASSWORD_CONSTANTS.DEFAULT_TEMP_PASSWORD_LENGTH;

    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    const requiredChars = [
      uppercaseChars[crypto.randomInt(0, uppercaseChars.length)],
      lowercaseChars[crypto.randomInt(0, lowercaseChars.length)],
      numberChars[crypto.randomInt(0, numberChars.length)],
      specialChars[crypto.randomInt(0, specialChars.length)],
    ];

    const allChars =
      options?.includeSpecialChars === false
        ? uppercaseChars + lowercaseChars + numberChars
        : uppercaseChars + lowercaseChars + numberChars + specialChars;

    const remainingLength = length - requiredChars.length;
    const randomChars: string[] = [];

    for (let i = 0; i < remainingLength; i++) {
      const randomIndex = crypto.randomInt(0, allChars.length);
      randomChars.push(allChars[randomIndex]);
    }

    const fullPasswordArray = [...requiredChars, ...randomChars];

    // Fisher-Yates shuffle array using CSPRNG
    for (let i = fullPasswordArray.length - 1; i > 0; i--) {
      const j = crypto.randomInt(0, i + 1);
      [fullPasswordArray[i], fullPasswordArray[j]] = [fullPasswordArray[j], fullPasswordArray[i]];
    }

    return fullPasswordArray.join('');
  }
}

export const passwordService = new PasswordService();

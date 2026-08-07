/**
 * Identity Module - Password Security Types & Interfaces
 */

/**
 * Detailed password strength validation feedback result
 */
export interface IPasswordStrengthResult {
  isValid: boolean;
  score: number; // 0 (weak) to 4 (strong)
  errors: string[];
  feedback: {
    hasMinLength: boolean;
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumber: boolean;
    hasSpecialChar: boolean;
  };
}

/**
 * Options for temporary password generation
 */
export interface ITempPasswordOptions {
  length?: number;
  includeSpecialChars?: boolean;
}

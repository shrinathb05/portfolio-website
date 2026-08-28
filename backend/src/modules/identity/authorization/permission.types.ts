import { PERMISSIONS } from './permission.constants';

/**
 * Union type of all valid system permission strings.
 */
export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

/**
 * User Identity Context passed for permission evaluation.
 */
export interface IPermissionContext {
  userId?: string;
  role: string;
  permissions?: string[];
}

/**
 * Detailed permission evaluation result response.
 */
export interface IPermissionEvaluationResult {
  isAllowed: boolean;
  permission: string;
  role: string;
  reason?: string;
}

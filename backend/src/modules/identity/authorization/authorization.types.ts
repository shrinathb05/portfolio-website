import { Permission } from './permission.types';

/**
 * Options configuring multi-permission evaluation logic.
 */
export interface IAuthorizationCheckOptions {
  requireAll?: boolean; // If true, requires user to possess ALL specified permissions
}

/**
 * Result of evaluating role hierarchy rank comparison.
 */
export interface IRoleHierarchyCheck {
  userRole: string;
  requiredRole: string;
  isSatisfied: boolean;
}

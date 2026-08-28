import { ROLE_HIERARCHY, AUTHORIZATION_ERROR_MESSAGES } from './authorization.constants';
import { ROLE_PERMISSIONS, PERMISSIONS } from './permission.constants';
import { Permission, IPermissionContext, IPermissionEvaluationResult } from './permission.types';
import { IAuthorizationCheckOptions } from './authorization.types';
import { AppError } from '../../../exceptions/AppError';

/**
 * AuthorizationService providing role hierarchy evaluations, permission matching,
 * and access control enforcement across platform features.
 */
export class AuthorizationService {
  /**
   * Retrieves array of permissions granted to a given role name.
   *
   * @param roleName - Name of the role (e.g. ADMIN, USER).
   * @returns Array of granted permission strings.
   */
  public getPermissionsForRole(roleName: string): string[] {
    const normalizedRole = roleName.toUpperCase();
    return ROLE_PERMISSIONS[normalizedRole] || [];
  }

  /**
   * Evaluates if a user role satisfies or exceeds a required minimum role rank.
   *
   * @param userRole - Role held by user.
   * @param requiredMinimumRole - Minimum role rank required.
   * @returns Boolean true if user rank is greater than or equal to required rank.
   */
  public hasRoleRank(userRole: string, requiredMinimumRole: string): boolean {
    const userRank = ROLE_HIERARCHY[userRole.toUpperCase()] || 0;
    const requiredRank = ROLE_HIERARCHY[requiredMinimumRole.toUpperCase()] || 0;

    return userRank >= requiredRank;
  }

  /**
   * Evaluates if a permission context grants access to a required permission string.
   *
   * @param context - Permission context containing role and custom permissions.
   * @param requiredPermission - Permission string required.
   * @returns Boolean true if permission is granted, false otherwise.
   */
  public hasPermission(
    context: IPermissionContext,
    requiredPermission: Permission | string,
  ): boolean {
    if (!context || !context.role) {
      return false;
    }

    const roleName = context.role.toUpperCase();
    const roleGrantedPermissions = this.getPermissionsForRole(roleName);
    const customPermissions = context.permissions || [];
    const allGranted = [...new Set([...roleGrantedPermissions, ...customPermissions])];

    // Master admin full or wildcard match
    if (
      allGranted.includes(PERMISSIONS.ADMIN_FULL) ||
      allGranted.includes('*') ||
      roleName === 'ADMIN'
    ) {
      return true;
    }

    return allGranted.includes(requiredPermission);
  }

  /**
   * Evaluates if a permission context grants access to multiple required permissions.
   *
   * @param context - Permission context.
   * @param requiredPermissions - Array of required permission strings.
   * @param options - Configures whether ALL or ANY permissions are required.
   * @returns Boolean true if access is granted.
   */
  public hasPermissions(
    context: IPermissionContext,
    requiredPermissions: (Permission | string)[],
    options?: IAuthorizationCheckOptions,
  ): boolean {
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const requireAll = options?.requireAll ?? true;

    if (requireAll) {
      return requiredPermissions.every((perm) => this.hasPermission(context, perm));
    }

    return requiredPermissions.some((perm) => this.hasPermission(context, perm));
  }

  /**
   * Evaluates permission context and throws AppError.forbidden if access is denied.
   *
   * @param context - Permission context.
   * @param requiredPermission - Required permission.
   * @returns IPermissionEvaluationResult on success.
   * @throws AppError.forbidden if evaluation fails.
   */
  public authorize(
    context: IPermissionContext,
    requiredPermission: Permission | string,
  ): IPermissionEvaluationResult {
    const isAllowed = this.hasPermission(context, requiredPermission);

    if (!isAllowed) {
      throw AppError.forbidden(AUTHORIZATION_ERROR_MESSAGES.FORBIDDEN);
    }

    return {
      isAllowed: true,
      permission: requiredPermission,
      role: context.role,
    };
  }
}

export const authorizationService = new AuthorizationService();

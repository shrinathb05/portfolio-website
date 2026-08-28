import { Request, Response, NextFunction } from 'express';
import { jwtService } from '../modules/identity/jwt/jwt.service';
import { sessionService } from '../modules/identity/session/session.service';
import { authorizationService } from '../modules/identity/authorization/authorization.service';
import { AppError } from '../exceptions/AppError';
import { AUTH_ERROR_MESSAGES } from '../modules/identity/auth/auth.constants';
import { AUTHORIZATION_ERROR_MESSAGES } from '../modules/identity/authorization/authorization.constants';
import { Permission } from '../modules/identity/authorization/permission.types';

/**
 * Express middleware to enforce authentication via Bearer token or HttpOnly access cookie.
 * Validates JWT signature and active session state in database, populating req.user context.
 */
export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    let token: string | undefined;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else if (req.cookies?.access_token) {
      token = req.cookies.access_token;
    }

    if (!token) {
      throw AppError.unauthorized(AUTH_ERROR_MESSAGES.UNAUTHORIZED);
    }

    const payload = jwtService.verifyAccessToken(token);

    if (payload.sessionId) {
      const session = await sessionService.getSessionById(payload.sessionId);
      if (
        !session ||
        !session.isActive ||
        (session.expiresAt && session.expiresAt.getTime() <= Date.now())
      ) {
        throw AppError.unauthorized('Session has expired or been revoked');
      }
    }

    const permissions = authorizationService.getPermissionsForRole(payload.role);

    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
      sessionId: payload.sessionId,
      permissions,
    };

    next();
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
    } else {
      next(AppError.unauthorized(AUTH_ERROR_MESSAGES.UNAUTHORIZED));
    }
  }
};

/**
 * Express middleware factory to enforce Role-Based Access Control (RBAC).
 * Verifies authenticated user has one of the allowed role names.
 *
 * @param allowedRoles - List of acceptable role names (e.g., 'ADMIN', 'USER').
 */
export const authorize = (...allowedRoles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(AppError.unauthorized('Authentication required'));
    }

    const userRole = req.user.role.toUpperCase();
    const normalizedAllowed = allowedRoles.map((r) => r.toUpperCase());

    if (userRole === 'ADMIN' || normalizedAllowed.includes(userRole)) {
      return next();
    }

    return next(
      AppError.forbidden(
        AUTHORIZATION_ERROR_MESSAGES.FORBIDDEN || 'Access denied: insufficient role privileges',
      ),
    );
  };
};

/**
 * Express middleware factory to enforce fine-grained Permission-Based Access Control.
 * Verifies authenticated user holds required permissions via role or custom grant.
 *
 * @param requiredPermissions - Array of permission strings required for endpoint access.
 */
export const requirePermissions = (...requiredPermissions: (Permission | string)[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(AppError.unauthorized('Authentication required'));
    }

    const isAllowed = authorizationService.hasPermissions(
      {
        role: req.user.role,
        permissions: req.user.permissions,
      },
      requiredPermissions,
      { requireAll: true },
    );

    if (!isAllowed) {
      return next(AppError.forbidden(AUTHORIZATION_ERROR_MESSAGES.FORBIDDEN));
    }

    return next();
  };
};

/**
 * Optional authentication middleware.
 * Attaches user context to req.user if a valid token is provided, but does not block unauthenticated requests.
 */
export const optionalAuthenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    let token: string | undefined;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else if (req.cookies?.access_token) {
      token = req.cookies.access_token;
    }

    if (token) {
      const payload = jwtService.verifyAccessToken(token);
      const permissions = authorizationService.getPermissionsForRole(payload.role);
      req.user = {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
        sessionId: payload.sessionId,
        permissions,
      };
    }
  } catch {
    // Ignore invalid tokens for optional auth
  }
  next();
};

import { Request, Response } from 'express';
import { authenticationService, AuthenticationService } from './auth.service';
import { ApiResponse } from '../../../utils/ApiResponse';
import { asyncHandler } from '../../../utils/AsyncHandler';
import { AUTH_CONSTANTS } from './auth.constants';

/**
 * Controller handling HTTP requests for user authentication, registration, session management, and profile retrieval.
 * Delegates all business logic to AuthenticationService.
 */
export class AuthController {
  private readonly authService: AuthenticationService;

  /**
   * @param service - Injected AuthenticationService instance (defaults to singleton authenticationService).
   */
  constructor(service: AuthenticationService = authenticationService) {
    this.authService = service;
  }

  /**
   * Registers a new user account.
   * POST /api/v1/auth/register
   */
  public register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const clientInfo = {
      userAgent: req.headers['user-agent'] || null,
      ipAddress: req.ip || req.socket.remoteAddress || null,
    };

    const result = await this.authService.registerUser(req.body, clientInfo);

    const sameSiteMode =
      (process.env.COOKIE_SAME_SITE as 'strict' | 'lax' | 'none') ||
      (process.env.NODE_ENV === 'production' ? 'none' : 'lax');
    const isSecure = process.env.NODE_ENV === 'production' || sameSiteMode === 'none';

    // Set refresh token in HttpOnly cookie
    res.cookie(AUTH_CONSTANTS.COOKIE_NAME_REFRESH_TOKEN, result.tokens.refreshToken, {
      httpOnly: true,
      secure: isSecure,
      sameSite: sameSiteMode,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    ApiResponse.created(res, result, 'User registered successfully');
  });

  /**
   * Authenticates user credentials and issues token pair.
   * POST /api/v1/auth/login
   */
  public login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const clientInfo = {
      userAgent: req.headers['user-agent'] || null,
      ipAddress: req.ip || req.socket.remoteAddress || null,
    };

    const result = await this.authService.loginUser(req.body, clientInfo);

    const sameSiteMode =
      (process.env.COOKIE_SAME_SITE as 'strict' | 'lax' | 'none') ||
      (process.env.NODE_ENV === 'production' ? 'none' : 'lax');
    const isSecure = process.env.NODE_ENV === 'production' || sameSiteMode === 'none';

    // Set refresh token in HttpOnly cookie
    res.cookie(AUTH_CONSTANTS.COOKIE_NAME_REFRESH_TOKEN, result.tokens.refreshToken, {
      httpOnly: true,
      secure: isSecure,
      sameSite: sameSiteMode,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    ApiResponse.success(res, result, 'Login successful');
  });

  /**
   * Revokes current login session and clears refresh cookie.
   * POST /api/v1/auth/logout
   */
  public logout = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const sessionId = req.user?.sessionId || req.body.sessionId;

    if (sessionId) {
      await this.authService.logoutUser(sessionId);
    }

    res.clearCookie(AUTH_CONSTANTS.COOKIE_NAME_REFRESH_TOKEN);

    ApiResponse.success(res, null, 'Logout successful');
  });

  /**
   * Rotates refresh token and issues a new access/refresh token pair.
   * POST /api/v1/auth/refresh
   */
  public refresh = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const refreshToken =
      req.cookies?.[AUTH_CONSTANTS.COOKIE_NAME_REFRESH_TOKEN] || req.body.refreshToken;

    if (!refreshToken) {
      ApiResponse.unauthorized(res, 'Refresh token is required');
      return;
    }

    const clientInfo = {
      userAgent: req.headers['user-agent'] || null,
      ipAddress: req.ip || req.socket.remoteAddress || null,
    };

    const result = await this.authService.refreshSession(refreshToken, clientInfo);

    const sameSiteMode =
      (process.env.COOKIE_SAME_SITE as 'strict' | 'lax' | 'none') ||
      (process.env.NODE_ENV === 'production' ? 'none' : 'lax');
    const isSecure = process.env.NODE_ENV === 'production' || sameSiteMode === 'none';

    // Set updated refresh token in HttpOnly cookie
    res.cookie(AUTH_CONSTANTS.COOKIE_NAME_REFRESH_TOKEN, result.tokens.refreshToken, {
      httpOnly: true,
      secure: isSecure,
      sameSite: sameSiteMode,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    ApiResponse.success(res, result, 'Token refreshed successfully');
  });

  /**
   * Retrieves profile details for the current user.
   * GET /api/v1/auth/me
   */
  public me = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    if (!req.user?.id) {
      ApiResponse.unauthorized(res, 'User authentication required');
      return;
    }

    const userProfile = await this.authService.getUserProfile(req.user.id);
    ApiResponse.success(res, userProfile, 'Profile retrieved successfully');
  });
}

export const authController = new AuthController();

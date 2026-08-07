import { Router } from 'express';
import { authController } from './auth.controller';
import { validate } from '../../../middlewares/validate.middleware';
import { authenticate } from '../../../middlewares/auth.middleware';
import { registerSchema, loginSchema, refreshTokenSchema } from './auth.validation';

const authRouter = Router();

/**
 * @route POST /api/v1/auth/register
 * @desc Register a new user account
 * @access Public
 */
authRouter.post('/register', validate(registerSchema), authController.register);

/**
 * @route POST /api/v1/auth/login
 * @desc Authenticate credentials and issue JWT tokens
 * @access Public
 */
authRouter.post('/login', validate(loginSchema), authController.login);

/**
 * @route POST /api/v1/auth/logout
 * @desc Revoke user session and clear refresh cookie
 * @access Authenticated
 */
authRouter.post('/logout', authenticate, authController.logout);

/**
 * @route POST /api/v1/auth/refresh
 * @desc Rotate access token using refresh token cookie or body
 * @access Public (Cookie/Body)
 */
authRouter.post('/refresh', validate(refreshTokenSchema), authController.refresh);

/**
 * @route GET /api/v1/auth/me
 * @desc Get current authenticated user profile
 * @access Authenticated
 */
authRouter.get('/me', authenticate, authController.me);

export default authRouter;

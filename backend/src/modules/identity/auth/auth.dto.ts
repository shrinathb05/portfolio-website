import { UserResponseDto } from '../user/user.dto';
import { IJwtTokenPair } from '../jwt/jwt.types';

/**
 * Payload required for registering a new user account.
 */
export interface RegisterDto {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  roleId?: string;
}

/**
 * Payload required for user login credential verification.
 */
export interface LoginDto {
  email: string;
  password: string;
}

/**
 * Metadata parameters capturing client environment context.
 */
export interface ClientInfoDto {
  userAgent?: string | null;
  ipAddress?: string | null;
}

/**
 * Standard authentication response contract returning profile and tokens.
 */
export interface AuthResponseDto {
  user: UserResponseDto;
  tokens: IJwtTokenPair;
  sessionId?: string;
}

/**
 * Payload parameters required for token refresh rotation.
 */
export interface RefreshSessionDto {
  refreshToken: string;
  clientInfo?: ClientInfoDto;
}

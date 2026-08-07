import { JwtPayload as StandardJwtPayload } from 'jsonwebtoken';

/**
 * Access Token Payload Claims Structure
 */
export interface IJwtAccessPayload extends StandardJwtPayload {
  sub: string; // User ID (UUID)
  email: string; // User Email
  role: string; // User Role Name (e.g., ADMIN, USER)
  sessionId?: string; // Associated Session ID
}

/**
 * Refresh Token Payload Claims Structure
 */
export interface IJwtRefreshPayload extends StandardJwtPayload {
  sub: string; // User ID (UUID)
  sessionId: string; // Refresh Session ID
  tokenVersion?: number; // Token Rotation Version
}

/**
 * Combined Token Pair Response Interface
 */
export interface IJwtTokenPair {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number; // Seconds until access token expires
}

/**
 * Options for Token Generation
 */
export interface IJwtSignOptions {
  expiresIn?: string | number;
  issuer?: string;
  audience?: string;
}

/**
 * Decoded Token Result Interface
 */
export interface IDecodedJwt<T = IJwtAccessPayload | IJwtRefreshPayload> {
  header: object;
  payload: T;
  signature: string;
}

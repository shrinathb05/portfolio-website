import jwt from 'jsonwebtoken';
import { env } from '../../../config/env';
import { AppError } from '../../../exceptions/AppError';
import { JWT_CONSTANTS, JWT_ERROR_MESSAGES } from './jwt.constants';
import {
  IJwtAccessPayload,
  IJwtRefreshPayload,
  IJwtTokenPair,
  IJwtSignOptions,
  IDecodedJwt,
} from './jwt.types';
import { jwtTokenStringSchema } from './jwt.validation';

/**
 * JWTService providing token generation, verification, and decoding.
 * Configured via environment variables without hardcoded secrets.
 */
export class JWTService {
  private readonly accessSecret: string;
  private readonly refreshSecret: string;
  private readonly accessExpiresIn: string;
  private readonly refreshExpiresIn: string;

  /**
   * @param accessSecret - Access token secret key (defaults to env.jwt.secret)
   * @param refreshSecret - Refresh token secret key (defaults to env.jwt.refreshSecret)
   * @param accessExpiresIn - Access token TTL (defaults to env.jwt.expiresIn)
   * @param refreshExpiresIn - Refresh token TTL (defaults to env.jwt.refreshExpiresIn)
   */
  constructor(
    accessSecret: string = env.jwt.secret,
    refreshSecret: string = env.jwt.refreshSecret,
    accessExpiresIn: string = env.jwt.expiresIn,
    refreshExpiresIn: string = env.jwt.refreshExpiresIn,
  ) {
    this.accessSecret = accessSecret;
    this.refreshSecret = refreshSecret;
    this.accessExpiresIn = accessExpiresIn;
    this.refreshExpiresIn = refreshExpiresIn;
  }

  /**
   * Generates a signed Access JWT token containing user identity and role claims.
   *
   * @param payload - Identity payload claims (sub, email, role, optional sessionId).
   * @param options - Optional signing configuration (expiresIn override, issuer, audience).
   * @returns Signed Access JWT token string.
   */
  public generateAccessToken(
    payload: Omit<IJwtAccessPayload, 'iat' | 'exp'>,
    options?: IJwtSignOptions,
  ): string {
    const secret = this.accessSecret;
    const expiresIn = (options?.expiresIn || this.accessExpiresIn) as jwt.SignOptions['expiresIn'];

    const signOptions: jwt.SignOptions = {
      expiresIn,
      algorithm: JWT_CONSTANTS.ALGORITHM,
    };

    if (options?.issuer) signOptions.issuer = options.issuer;
    if (options?.audience) signOptions.audience = options.audience;

    return jwt.sign(payload, secret, signOptions);
  }

  /**
   * Generates a signed Refresh JWT token containing subject and session claims.
   *
   * @param payload - Refresh payload claims (sub, sessionId, optional tokenVersion).
   * @param options - Optional signing configuration.
   * @returns Signed Refresh JWT token string.
   */
  public generateRefreshToken(
    payload: Omit<IJwtRefreshPayload, 'iat' | 'exp'>,
    options?: IJwtSignOptions,
  ): string {
    const secret = this.refreshSecret;
    const expiresIn = (options?.expiresIn || this.refreshExpiresIn) as jwt.SignOptions['expiresIn'];

    const signOptions: jwt.SignOptions = {
      expiresIn,
      algorithm: JWT_CONSTANTS.ALGORITHM,
    };

    if (options?.issuer) signOptions.issuer = options.issuer;
    if (options?.audience) signOptions.audience = options.audience;

    return jwt.sign(payload, secret, signOptions);
  }

  /**
   * Verifies signature and expiration of an Access JWT token string.
   *
   * @param token - Access JWT token string.
   * @returns Verified IJwtAccessPayload claims.
   * @throws AppError.unauthorized if token is expired or invalid.
   */
  public verifyAccessToken(token: string): IJwtAccessPayload {
    jwtTokenStringSchema.parse(token);

    try {
      const decoded = jwt.verify(token, this.accessSecret, {
        algorithms: [JWT_CONSTANTS.ALGORITHM],
      }) as IJwtAccessPayload;

      return decoded;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw AppError.unauthorized(JWT_ERROR_MESSAGES.EXPIRED_TOKEN);
      }
      throw AppError.unauthorized(JWT_ERROR_MESSAGES.INVALID_TOKEN);
    }
  }

  /**
   * Verifies signature and expiration of a Refresh JWT token string.
   *
   * @param token - Refresh JWT token string.
   * @returns Verified IJwtRefreshPayload claims.
   * @throws AppError.unauthorized if token is expired or invalid.
   */
  public verifyRefreshToken(token: string): IJwtRefreshPayload {
    jwtTokenStringSchema.parse(token);

    try {
      const decoded = jwt.verify(token, this.refreshSecret, {
        algorithms: [JWT_CONSTANTS.ALGORITHM],
      }) as IJwtRefreshPayload;

      return decoded;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw AppError.unauthorized(JWT_ERROR_MESSAGES.EXPIRED_TOKEN);
      }
      throw AppError.unauthorized(JWT_ERROR_MESSAGES.INVALID_TOKEN);
    }
  }

  /**
   * Decodes a JWT token string without verification.
   * Returns complete decoded header, payload, and signature or null if malformed.
   *
   * @param token - JWT token string to decode.
   * @returns Decoded IDecodedJwt object or null.
   */
  public decodeToken<T = IJwtAccessPayload | IJwtRefreshPayload>(
    token: string,
  ): IDecodedJwt<T> | null {
    try {
      const decodedComplete = jwt.decode(token, { complete: true });

      if (!decodedComplete || typeof decodedComplete === 'string') {
        return null;
      }

      return {
        header: decodedComplete.header,
        payload: decodedComplete.payload as T,
        signature: decodedComplete.signature,
      };
    } catch {
      return null;
    }
  }

  /**
   * Generates both Access and Refresh tokens simultaneously in a single helper call.
   *
   * @param accessPayload - Access token payload claims.
   * @param refreshPayload - Refresh token payload claims.
   * @returns IJwtTokenPair containing accessToken, refreshToken, tokenType, and expiresIn.
   */
  public generateTokenPair(
    accessPayload: Omit<IJwtAccessPayload, 'iat' | 'exp'>,
    refreshPayload: Omit<IJwtRefreshPayload, 'iat' | 'exp'>,
  ): IJwtTokenPair {
    const accessToken = this.generateAccessToken(accessPayload);
    const refreshToken = this.generateRefreshToken(refreshPayload);

    return {
      accessToken,
      refreshToken,
      tokenType: JWT_CONSTANTS.TOKEN_TYPE,
      expiresIn: 15 * 60, // 15 minutes in seconds
    };
  }
}

export const jwtService = new JWTService();

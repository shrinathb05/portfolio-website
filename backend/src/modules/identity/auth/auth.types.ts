import { UserResponseDto } from '../user/user.dto';
import { IJwtTokenPair } from '../jwt/jwt.types';
import { RegisterDto, LoginDto, ClientInfoDto, AuthResponseDto } from './auth.dto';

export type { RegisterDto, LoginDto, ClientInfoDto, AuthResponseDto };

/**
 * Legacy Token Pair Contract
 */
export type ITokenPair = IJwtTokenPair;

/**
 * Decoded JWT Payload Representation
 */
export interface IJwtPayload {
  sub: string; // User ID (UUID)
  email: string;
  role: string;
  sessionId?: string;
  iat?: number;
  exp?: number;
}

/**
 * User Credentials DTO for Authentication
 */
export interface ILoginCredentials {
  email: string;
  password: string;
}

/**
 * User Registration Payload DTO
 */
export interface IRegisterPayload {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

/**
 * Standard Authentication Response Payload
 */
export interface IAuthResponseData {
  user: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
    role: string;
  };
  tokens: ITokenPair;
}

/**
 * Validated User Identity Context Interface
 */
export interface IValidatedUserContext {
  user: UserResponseDto;
  roleName: string;
}

/**
 * Authentication Service Interface Contract
 */
export interface IAuthenticationService {
  validateUser(email: string, password: string): Promise<UserResponseDto>;
  registerUser(dto: RegisterDto, clientInfo?: ClientInfoDto): Promise<AuthResponseDto>;
  loginUser(dto: LoginDto, clientInfo?: ClientInfoDto): Promise<AuthResponseDto>;
  logoutUser(sessionId: string): Promise<void>;
  refreshSession(refreshToken: string, clientInfo?: ClientInfoDto): Promise<AuthResponseDto>;
  verifySession(sessionId: string): Promise<boolean>;
}

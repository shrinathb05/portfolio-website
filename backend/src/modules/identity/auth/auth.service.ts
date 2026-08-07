import { userService, UserService } from '../user/user.service';
import { passwordService, PasswordService } from '../password/password.service';
import { jwtService, JWTService } from '../jwt/jwt.service';
import { sessionService, SessionService } from '../session/session.service';
import { authorizationService, AuthorizationService } from '../authorization/authorization.service';
import { roleRepository, RoleRepository } from '../role/role.repository';
import { RegisterDto, LoginDto, ClientInfoDto, AuthResponseDto } from './auth.dto';
import { UserResponseDto } from '../user/user.dto';
import { AUTH_ERROR_MESSAGES } from './auth.constants';
import { AppError } from '../../../exceptions/AppError';

/**
 * AuthenticationService encapsulating core identity authentication, token issuance,
 * session tracking, and credential verification business rules.
 */
export class AuthenticationService {
  private readonly userService: UserService;
  private readonly passwordService: PasswordService;
  private readonly jwtService: JWTService;
  private readonly sessionService: SessionService;
  private readonly authorizationService: AuthorizationService;
  private readonly roleRepository: RoleRepository;

  /**
   * @param uService - Injected UserService instance.
   * @param pService - Injected PasswordService instance.
   * @param jService - Injected JWTService instance.
   * @param sService - Injected SessionService instance.
   * @param aService - Injected AuthorizationService instance.
   * @param rRepo - Injected RoleRepository instance.
   */
  constructor(
    uService: UserService = userService,
    pService: PasswordService = passwordService,
    jService: JWTService = jwtService,
    sService: SessionService = sessionService,
    aService: AuthorizationService = authorizationService,
    rRepo: RoleRepository = roleRepository,
  ) {
    this.userService = uService;
    this.passwordService = pService;
    this.jwtService = jService;
    this.sessionService = sService;
    this.authorizationService = aService;
    this.roleRepository = rRepo;
  }

  /**
   * Validates user credentials (email & plaintext password candidate).
   * Verifies user exists, account is active, and password matches stored hash.
   *
   * @param email - User email address.
   * @param password - Candidate plaintext password.
   * @returns Validated UserResponseDto.
   * @throws AppError.unauthorized if credentials or active state validation fails.
   */
  public async validateUser(email: string, password: string): Promise<UserResponseDto> {
    const userEntity = await this.userService.getUserEntityByEmail(email);

    if (!userEntity) {
      throw AppError.unauthorized(AUTH_ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    if (!userEntity.isActive) {
      throw AppError.unauthorized(AUTH_ERROR_MESSAGES.ACCOUNT_DISABLED);
    }

    const isPasswordValid = await this.passwordService.compare(password, userEntity.password);

    if (!isPasswordValid) {
      throw AppError.unauthorized(AUTH_ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    return this.userService.getUserById(userEntity.id);
  }

  /**
   * Registers a new user account, hashes password, creates active login session, and issues JWT tokens.
   *
   * @param dto - Registration payload.
   * @param clientInfo - Client User Agent and IP address metadata.
   * @returns AuthResponseDto containing profile, token pair, and session ID.
   */
  public async registerUser(
    dto: RegisterDto,
    clientInfo?: ClientInfoDto,
  ): Promise<AuthResponseDto> {
    // 1. Check if email already exists
    const existingUser = await this.userService.getUserEntityByEmail(dto.email);
    if (existingUser) {
      throw AppError.conflict(AUTH_ERROR_MESSAGES.EMAIL_ALREADY_EXISTS);
    }

    // 2. Validate password strength
    this.passwordService.validateStrength(dto.password);

    // 3. Hash candidate password
    const hashedPassword = await this.passwordService.hash(dto.password);

    // 4. Resolve default USER role if roleId not provided
    let targetRoleId = dto.roleId;
    if (!targetRoleId) {
      const defaultRole = await this.roleRepository.findByName('USER');
      if (defaultRole) {
        targetRoleId = defaultRole.id;
      } else {
        throw AppError.badRequest('Default system role USER does not exist');
      }
    }

    // 5. Create User domain entity
    const userDto = await this.userService.createUser({
      email: dto.email,
      password: hashedPassword,
      firstName: dto.firstName,
      lastName: dto.lastName,
      roleId: targetRoleId,
      isActive: true,
    });

    // 6. Resolve role name string for JWT claims
    const roleRecord = userDto.roleId ? await this.roleRepository.findById(userDto.roleId) : null;
    const roleName = roleRecord?.name || 'USER';

    // 7. Create Session record first to obtain sessionId for token claim payload
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const session = await this.sessionService.createSession({
      userId: userDto.id,
      tokenHash: 'pending_issuance',
      userAgent: clientInfo?.userAgent,
      ipAddress: clientInfo?.ipAddress,
      expiresAt,
    });

    // 8. Generate short-lived Access and long-lived Refresh JWT tokens
    const tokens = this.jwtService.generateTokenPair(
      {
        sub: userDto.id,
        email: userDto.email,
        role: roleName,
        sessionId: session.id,
      },
      {
        sub: userDto.id,
        sessionId: session.id,
      },
    );

    return {
      user: userDto,
      tokens,
      sessionId: session.id,
    };
  }

  /**
   * Authenticates user credentials, creates a new login session, and issues JWT tokens.
   *
   * @param dto - Login credentials (email & password).
   * @param clientInfo - Client User Agent and IP address metadata.
   * @returns AuthResponseDto containing user profile, token pair, and session ID.
   */
  public async loginUser(dto: LoginDto, clientInfo?: ClientInfoDto): Promise<AuthResponseDto> {
    // 1. Validate credentials and retrieve user profile
    const user = await this.validateUser(dto.email, dto.password);

    // 2. Resolve role name string for JWT claim payload
    const roleRecord = user.roleId ? await this.roleRepository.findById(user.roleId) : null;
    const roleName = roleRecord?.name || 'USER';

    // 3. Create active login session
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const session = await this.sessionService.createSession({
      userId: user.id,
      tokenHash: 'active_session_hash',
      userAgent: clientInfo?.userAgent,
      ipAddress: clientInfo?.ipAddress,
      expiresAt,
    });

    // 4. Generate short-lived Access and long-lived Refresh JWT tokens
    const tokens = this.jwtService.generateTokenPair(
      {
        sub: user.id,
        email: user.email,
        role: roleName,
        sessionId: session.id,
      },
      {
        sub: user.id,
        sessionId: session.id,
      },
    );

    return {
      user,
      tokens,
      sessionId: session.id,
    };
  }

  /**
   * Revokes user login session.
   *
   * @param sessionId - Session UUID to revoke.
   */
  public async logoutUser(sessionId: string): Promise<void> {
    await this.sessionService.revokeSession(sessionId);
  }

  /**
   * Rotates refresh token and issues a new access/refresh token pair.
   * Verifies refresh token signature and session validity in PostgreSQL.
   *
   * @param refreshToken - Candidate refresh token string.
   * @param clientInfo - Optional client IP / user agent metadata.
   * @returns AuthResponseDto with new tokens and profile.
   * @throws AppError.unauthorized if token or session is invalid/revoked.
   */
  public async refreshSession(
    refreshToken: string,
    clientInfo?: ClientInfoDto,
  ): Promise<AuthResponseDto> {
    // 1. Verify Refresh Token JWT signature and payload claims
    const decoded = this.jwtService.verifyRefreshToken(refreshToken);

    if (!decoded.sessionId) {
      throw AppError.unauthorized(AUTH_ERROR_MESSAGES.REFRESH_TOKEN_INVALID);
    }

    // 2. Validate session status in database
    const session = await this.sessionService.validateSession(decoded.sessionId);

    // 3. Retrieve user profile
    const user = await this.userService.getUserById(session.userId);

    if (!user || !user.isActive) {
      throw AppError.unauthorized(AUTH_ERROR_MESSAGES.ACCOUNT_DISABLED);
    }

    // 4. Resolve user role name
    const roleRecord = user.roleId ? await this.roleRepository.findById(user.roleId) : null;
    const roleName = roleRecord?.name || 'USER';

    // 5. Revoke old session (Token Rotation Policy)
    await this.sessionService.revokeSession(session.id);

    // 6. Create new active session
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const newSession = await this.sessionService.createSession({
      userId: user.id,
      tokenHash: 'rotated_session_hash',
      userAgent: clientInfo?.userAgent || session.userAgent,
      ipAddress: clientInfo?.ipAddress || session.ipAddress,
      expiresAt,
    });

    // 7. Issue new token pair
    const tokens = this.jwtService.generateTokenPair(
      {
        sub: user.id,
        email: user.email,
        role: roleName,
        sessionId: newSession.id,
      },
      {
        sub: user.id,
        sessionId: newSession.id,
      },
    );

    return {
      user,
      tokens,
      sessionId: newSession.id,
    };
  }

  /**
   * Retrieves full user profile by user ID.
   *
   * @param userId - User UUID.
   * @returns UserResponseDto profile object.
   */
  public async getUserProfile(userId: string): Promise<UserResponseDto> {
    return this.userService.getUserById(userId);
  }

  /**
   * Verifies if a session ID is valid, unrevoked, and unexpired.
   *
   * @param sessionId - Session UUID to test.
   * @returns Boolean true if session is valid.
   */
  public async verifySession(sessionId: string): Promise<boolean> {
    try {
      const session = await this.sessionService.validateSession(sessionId);
      return session.isActive;
    } catch {
      return false;
    }
  }
}

export const authenticationService = new AuthenticationService();

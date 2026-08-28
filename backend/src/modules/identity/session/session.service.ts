import { ISessionRepository } from './session.repository.interface';
import { sessionRepository } from './session.repository';
import { CreateSessionDto, SessionResponseDto } from './session.dto';
import { toSessionResponseDto, toSessionResponseDtoList } from './session.mapper';
import { SESSION_ERROR_MESSAGES } from './session.constants';
import { AppError } from '../../../exceptions/AppError';
import { Prisma } from '@prisma/client';

/**
 * SessionService encapsulating user login session business rules.
 */
export class SessionService {
  private readonly sessionRepository: ISessionRepository;

  /**
   * @param sessionRepo - Injected ISessionRepository implementation (defaults to sessionRepository singleton).
   */
  constructor(sessionRepo: ISessionRepository = sessionRepository) {
    this.sessionRepository = sessionRepo;
  }

  /**
   * Creates a new user session record.
   */
  public async createSession(dto: CreateSessionDto): Promise<SessionResponseDto> {
    const createInput: Prisma.UserSessionCreateInput = {
      tokenHash: dto.tokenHash,
      userAgent: dto.userAgent || null,
      ipAddress: dto.ipAddress || null,
      expiresAt: dto.expiresAt,
      user: {
        connect: { id: dto.userId },
      },
    };

    const session = await this.sessionRepository.create(createInput);
    return toSessionResponseDto(session);
  }

  /**
   * Retrieves a session record by ID.
   * @throws AppError.notFound if session does not exist.
   */
  public async getSessionById(id: string): Promise<SessionResponseDto> {
    const session = await this.sessionRepository.findById(id);

    if (!session) {
      throw AppError.notFound(SESSION_ERROR_MESSAGES.NOT_FOUND);
    }

    return toSessionResponseDto(session);
  }

  /**
   * Retrieves a session record by token hash.
   * @throws AppError.notFound if session does not exist.
   */
  public async getSessionByTokenHash(tokenHash: string): Promise<SessionResponseDto> {
    const session = await this.sessionRepository.findByTokenHash(tokenHash);

    if (!session) {
      throw AppError.notFound(SESSION_ERROR_MESSAGES.NOT_FOUND);
    }

    return toSessionResponseDto(session);
  }

  /**
   * Retrieves list of all currently active sessions for a user ID.
   */
  public async getUserActiveSessions(userId: string): Promise<SessionResponseDto[]> {
    const sessions = await this.sessionRepository.findActiveByUserId(userId);
    return toSessionResponseDtoList(sessions);
  }

  /**
   * Validates if a session is valid, unrevoked, and unexpired.
   * @throws AppError.notFound if session does not exist.
   * @throws AppError.unauthorized if session is revoked or expired.
   */
  public async validateSession(id: string): Promise<SessionResponseDto> {
    const session = await this.sessionRepository.findById(id);

    if (!session) {
      throw AppError.notFound(SESSION_ERROR_MESSAGES.NOT_FOUND);
    }

    if (session.revokedAt !== null) {
      throw AppError.unauthorized(SESSION_ERROR_MESSAGES.SESSION_REVOKED);
    }

    if (new Date() >= session.expiresAt) {
      throw AppError.unauthorized(SESSION_ERROR_MESSAGES.SESSION_EXPIRED);
    }

    return toSessionResponseDto(session);
  }

  /**
   * Revokes a single session record by ID.
   * @throws AppError.notFound if session does not exist.
   */
  public async revokeSession(id: string): Promise<void> {
    const session = await this.sessionRepository.findById(id);

    if (!session) {
      throw AppError.notFound(SESSION_ERROR_MESSAGES.NOT_FOUND);
    }

    await this.sessionRepository.revokeSession(id);
  }

  /**
   * Revokes all active session records for a specific user ID.
   * @returns Total count of revoked session records.
   */
  public async revokeAllUserSessions(userId: string): Promise<number> {
    return this.sessionRepository.revokeAllUserSessions(userId);
  }
}

export const sessionService = new SessionService();

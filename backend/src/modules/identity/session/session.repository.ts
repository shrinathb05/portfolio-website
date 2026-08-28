import { BaseRepository } from '../../../shared/database/BaseRepository';
import { UserSession, Prisma } from '@prisma/client';
import { prisma } from '../../../lib/prisma';
import { ISessionRepository } from './session.repository.interface';

/**
 * SessionRepository subclassing BaseRepository to provide UserSession data persistence.
 */
export class SessionRepository
  extends BaseRepository<
    UserSession,
    Prisma.UserSessionCreateInput,
    Prisma.UserSessionUpdateInput,
    Prisma.UserSessionWhereInput,
    Prisma.UserSessionSelect,
    Prisma.UserSessionInclude
  >
  implements ISessionRepository
{
  constructor() {
    super(prisma.userSession as any, false);
  }

  /**
   * Finds session record matching token hash string.
   */
  public async findByTokenHash(tokenHash: string): Promise<UserSession | null> {
    return this.modelDelegate.findFirst({
      where: { tokenHash },
    });
  }

  /**
   * Finds all unrevoked and unexpired session records for a user ID.
   */
  public async findActiveByUserId(userId: string): Promise<UserSession[]> {
    const now = new Date();
    return this.modelDelegate.findMany({
      where: {
        userId,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Revokes a session record by setting revokedAt timestamp.
   */
  public async revokeSession(id: string): Promise<UserSession> {
    return this.modelDelegate.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  }

  /**
   * Revokes all active session records for a specific user ID.
   */
  public async revokeAllUserSessions(userId: string): Promise<number> {
    const result = await this.modelDelegate.updateMany({
      where: {
        userId,
        revokedAt: null,
      },
      data: { revokedAt: new Date() },
    });

    return result.count;
  }
}

export const sessionRepository = new SessionRepository();

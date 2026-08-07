import { IBaseRepository } from '../../../shared/database/Repository.interface';
import { UserSession, Prisma } from '@prisma/client';

/**
 * Interface contract for SessionRepository enforcing Dependency Inversion Principle (DIP).
 */
export interface ISessionRepository extends IBaseRepository<
  UserSession,
  Prisma.UserSessionCreateInput,
  Prisma.UserSessionUpdateInput,
  Prisma.UserSessionWhereInput,
  Prisma.UserSessionSelect,
  Prisma.UserSessionInclude
> {
  /**
   * Find a session by its token hash string.
   */
  findByTokenHash(tokenHash: string): Promise<UserSession | null>;

  /**
   * Find all currently active (unrevoked & unexpired) sessions for a user ID.
   */
  findActiveByUserId(userId: string): Promise<UserSession[]>;

  /**
   * Revoke a single session record by setting revokedAt timestamp.
   */
  revokeSession(id: string): Promise<UserSession>;

  /**
   * Revoke all active sessions for a specific user ID.
   * Returns total count of revoked session records.
   */
  revokeAllUserSessions(userId: string): Promise<number>;
}

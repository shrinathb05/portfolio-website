import { UserSession, User } from '@prisma/client';

/**
 * Session Domain Entity Model representing a user login session record.
 */
export class SessionEntity implements UserSession {
  public id!: string;
  public userId!: string;
  public tokenHash!: string;
  public userAgent!: string | null;
  public ipAddress!: string | null;
  public expiresAt!: Date;
  public createdAt!: Date;
  public revokedAt!: Date | null;
  public user?: User;

  constructor(partial: Partial<SessionEntity>) {
    Object.assign(this, partial);
  }

  /**
   * Status check indicating if the session is active (not revoked and not expired).
   */
  public get isActive(): boolean {
    const now = new Date();
    return this.revokedAt === null && this.expiresAt > now;
  }

  /**
   * Status check indicating if the session has been revoked.
   */
  public get isRevoked(): boolean {
    return this.revokedAt !== null;
  }

  /**
   * Status check indicating if the session has expired.
   */
  public get isExpired(): boolean {
    return new Date() >= this.expiresAt;
  }
}

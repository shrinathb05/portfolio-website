import { UserSession } from '@prisma/client';
import { SessionResponseDto } from './session.dto';

/**
 * Transforms a raw Prisma UserSession database model into a clean SessionResponseDto.
 * Computes active, revoked, and expired status flags.
 *
 * @param session - Raw UserSession database record.
 * @returns SessionResponseDto object.
 */
export const toSessionResponseDto = (session: UserSession): SessionResponseDto => {
  const now = new Date();
  const isRevoked = session.revokedAt !== null;
  const isExpired = now >= session.expiresAt;
  const isActive = !isRevoked && !isExpired;

  return {
    id: session.id,
    userId: session.userId,
    userAgent: session.userAgent || null,
    ipAddress: session.ipAddress || null,
    isActive,
    isRevoked,
    isExpired,
    expiresAt: session.expiresAt,
    createdAt: session.createdAt,
    revokedAt: session.revokedAt || null,
  };
};

/**
 * Transforms an array of UserSession database records into a list of SessionResponseDto objects.
 */
export const toSessionResponseDtoList = (sessions: UserSession[]): SessionResponseDto[] => {
  return sessions.map(toSessionResponseDto);
};

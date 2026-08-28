/**
 * Payload parameters required to create a new session record.
 */
export interface CreateSessionDto {
  userId: string;
  tokenHash: string;
  userAgent?: string | null;
  ipAddress?: string | null;
  expiresAt: Date;
}

/**
 * Clean Session Response DTO contract returned to caller.
 */
export interface SessionResponseDto {
  id: string;
  userId: string;
  userAgent: string | null;
  ipAddress: string | null;
  isActive: boolean;
  isRevoked: boolean;
  isExpired: boolean;
  expiresAt: Date;
  createdAt: Date;
  revokedAt: Date | null;
}

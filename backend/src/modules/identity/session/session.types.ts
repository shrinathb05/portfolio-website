import { UserSession } from '@prisma/client';
import { CreateSessionDto, SessionResponseDto } from './session.dto';

export type { CreateSessionDto, SessionResponseDto };

/**
 * Interface representing Session domain entity attributes.
 */
export interface ISessionDomainAttributes extends UserSession {
  isActive: boolean;
  isRevoked: boolean;
  isExpired: boolean;
}

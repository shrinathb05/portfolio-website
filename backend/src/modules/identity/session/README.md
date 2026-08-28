# Session Infrastructure Sub-Module & Architecture Guide

## 1. Overview
The **Session Infrastructure Sub-Module** (`src/modules/identity/session/`) manages refresh token session persistence, active session lookups, and session revocation in PostgreSQL via Prisma ORM.

> **Scope Note**: This module provides session persistence utilities only. It does NOT implement HTTP routes, controllers, or refresh token rotation endpoints.

---

## 2. Key Capabilities
- **Session Entity (`SessionEntity`)**: Encapsulates session status getters (`isActive`, `isRevoked`, `isExpired`).
- **Session Repository (`SessionRepository`)**: Inherits generic CRUD operations from `BaseRepository` and provides `findByTokenHash`, `findActiveByUserId`, `revokeSession`, and `revokeAllUserSessions`.
- **Session Service (`SessionService`)**: Provides session creation, lookup, validation, single session revocation, and bulk user session revocation.

---

## 3. Data Schema
Reflects the `user_sessions` PostgreSQL database table:
- `id`: UUID v4 primary key.
- `userId`: Relation to `User` entity.
- `tokenHash`: Hash of issued refresh token string.
- `userAgent`: Client user agent string.
- `ipAddress`: Client IP address string.
- `expiresAt`: Timestamp after which session becomes invalid.
- `createdAt`: Session creation timestamp.
- `revokedAt`: Timestamp when session was manually revoked (null if active).

---

## 4. Usage Example
```typescript
import { sessionService } from './session.service';

// 1. Create new user session
const session = await sessionService.createSession({
  userId: 'usr_uuid_123',
  tokenHash: 'hashed_token_string',
  expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
});

// 2. Validate session
const validSession = await sessionService.validateSession(session.id);

// 3. Revoke single session
await sessionService.revokeSession(session.id);

// 4. Revoke all user sessions
const count = await sessionService.revokeAllUserSessions('usr_uuid_123');
```

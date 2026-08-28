# Authentication Sub-Module & Architecture Guide

## 1. Overview
The **Authentication Sub-Module** (`src/modules/identity/auth/`) provides business logic for user credential validation, user registration, login authentication, token refresh rotation, and session logout.

> **Scope Note**: This module provides domain business logic services (`AuthenticationService`) only. It does NOT implement Express controllers, HTTP routes, or OAuth middleware.

---

## 2. Key Capabilities & Methods
- **`validateUser(email, password)`**: Validates user credentials, checking account existence, active state, and bcrypt password match.
- **`registerUser(dto, clientInfo)`**: Hashes candidate password, creates user record in PostgreSQL via `UserService`, generates JWT token pair via `JWTService`, and creates login session via `SessionService`.
- **`loginUser(dto, clientInfo)`**: Authenticates user credentials, generates short-lived Access and long-lived Refresh JWT tokens, and records session metadata.
- **`logoutUser(sessionId)`**: Revokes current session via `SessionService.revokeSession()`.
- **`refreshSession(refreshToken, clientInfo)`**: Verifies Refresh JWT token signature, validates session status in PostgreSQL, revokes old session, creates new rotated session, and issues a new token pair.
- **`verifySession(sessionId)`**: Validates session active state.

---

## 3. Orchestrated Domain Services
- `UserService`: User domain creation and email lookups.
- `PasswordService`: Salted password hashing and bcrypt comparison.
- `JWTService`: Access and Refresh JWT signing and cryptographic verification.
- `SessionService`: Refresh token session persistence and revocation.
- `AuthorizationService`: Role hierarchy and permission evaluation.

---

## 4. Usage Example
```typescript
import { authenticationService } from './auth.service';

// 1. Register new user
const authResult = await authenticationService.registerUser({
  email: 'dev@example.com',
  password: 'StrongPassword123!',
  firstName: 'Jane',
  lastName: 'Doe',
});

// 2. Login user
const loginResult = await authenticationService.loginUser({
  email: 'dev@example.com',
  password: 'StrongPassword123!',
});

// 3. Refresh session tokens
const refreshResult = await authenticationService.refreshSession(
  loginResult.tokens.refreshToken,
);

// 4. Logout session
await authenticationService.logoutUser(loginResult.sessionId!);
```

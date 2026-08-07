# JWT Infrastructure Sub-Module & Architecture Guide

## 1. Overview
The **JWT Infrastructure Sub-Module** (`src/modules/identity/jwt/`) provides low-level token management, signing, verification, and decoding utilities using `jsonwebtoken`.

> **Scope Note**: This module does NOT implement authentication routes (`/login`, `/register`), HTTP middlewares (`requireAuth`), or route protection. It is a stateless token utility consumed by identity services and middleware handlers.

---

## 2. Key Capabilities
- **`generateAccessToken`**: Signs short-lived Access JWT tokens containing user identity and role claims.
- **`generateRefreshToken`**: Signs long-lived Refresh JWT tokens containing user subject ID and session UUID.
- **`verifyAccessToken`**: Validates signature and expiration of Access JWT tokens. Throws standardized `AppError.unauthorized` on invalid/expired tokens.
- **`verifyRefreshToken`**: Validates signature and expiration of Refresh JWT tokens.
- **`decodeToken`**: Inspects unverified token header and payload claims without verifying cryptographic signatures.

---

## 3. Configuration Parameters
All secrets and expiration durations are derived strictly from environment variables:
- `JWT_SECRET`: Secret key for signing Access Tokens.
- `JWT_REFRESH_SECRET`: Secret key for signing Refresh Tokens.
- `JWT_EXPIRES_IN`: Access token TTL (e.g., `15m`).
- `JWT_REFRESH_EXPIRES_IN`: Refresh token TTL (e.g., `7d`).

---

## 4. Usage Example
```typescript
import { jwtService } from './jwt.service';

// 1. Generate Access Token
const accessToken = jwtService.generateAccessToken({
  sub: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  email: 'admin@example.com',
  role: 'ADMIN',
});

// 2. Verify Access Token
const accessPayload = jwtService.verifyAccessToken(accessToken);
console.log(accessPayload.sub, accessPayload.role);

// 3. Generate Refresh Token
const refreshToken = jwtService.generateRefreshToken({
  sub: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  sessionId: 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
});

// 4. Verify Refresh Token
const refreshPayload = jwtService.verifyRefreshToken(refreshToken);
console.log(refreshPayload.sessionId);

// 5. Decode Token
const decoded = jwtService.decodeToken(accessToken);
console.log(decoded?.header, decoded?.payload);
```

---

## 5. Dependencies
- `jsonwebtoken`: RSA/HMAC JWT token signing & verification.
- `@types/jsonwebtoken`: TypeScript type definitions.
- `zod`: Payload and format schema validation.

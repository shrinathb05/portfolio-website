# Identity Module System Specification

## 1. Purpose & Domain Scope
The **Identity Module** provides centralized user authentication, account persistence, Role-Based Access Control (RBAC), session management, and credential governance for the platform.

Designed following Clean Architecture and Feature-Based Modular Architecture principles, the Identity Module decouples HTTP framing, business rules, token management, and persistence layer abstractions.

---

## 2. Folder Structure
```text
src/modules/identity/
├── auth/                       # Authentication sub-module
│   ├── auth.constants.ts       # Auth route constants & token expiration parameters
│   ├── auth.types.ts           # Token pair DTOs, JWT payloads, login/register types
│   ├── index.ts                # Auth barrel export
│   └── README.md               # Auth sub-module specification
├── user/                       # User management sub-module
│   ├── user.constants.ts       # User bounds, page defaults, error messages
│   ├── user.mapper.ts          # Entity to clean response DTO transformation
│   ├── user.types.ts           # User response, creation, and update DTOs
│   ├── index.ts                # User barrel export
│   └── README.md               # User sub-module specification
├── role/                       # Role-Based Access Control (RBAC) sub-module
│   ├── role.constants.ts       # System default roles (ADMIN, USER, GUEST)
│   ├── role.types.ts           # Role DTOs and permission scopes
│   ├── index.ts                # Role barrel export
│   └── README.md               # Role sub-module specification
├── session/                    # Refresh session management sub-module
│   ├── index.ts                # Session barrel export
│   └── README.md               # Session sub-module specification
├── shared/                     # Shared cross-cutting identity helpers
│   ├── index.ts                # Shared barrel export
│   └── README.md               # Shared sub-module specification
├── index.ts                    # Root identity module barrel export
└── README.md                   # Master identity module specification
```

---

## 3. Future APIs & Endpoints

### Authentication Endpoints (`/api/v1/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Register new user account | Public |
| `POST` | `/api/v1/auth/login` | Authenticate credentials & issue JWT tokens | Public |
| `POST` | `/api/v1/auth/refresh` | Rotate access token using HttpOnly refresh cookie | Public (Cookie) |
| `POST` | `/api/v1/auth/logout` | Revoke current session & clear refresh cookie | Yes |
| `GET` | `/api/v1/auth/me` | Retrieve profile context for current user | Yes |
| `GET` | `/api/v1/auth/sessions` | List active login sessions for current user | Yes |
| `DELETE` | `/api/v1/auth/sessions/:sessionId` | Revoke specific login session | Yes |

### User Management Endpoints (`/api/v1/users`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/users` | List paginated users with role/status filters | Admin |
| `GET` | `/api/v1/users/:id` | Retrieve user account by UUID | Admin / Self |
| `PATCH` | `/api/v1/users/:id` | Update user profile details or role assignment | Admin / Self |
| `DELETE` | `/api/v1/users/:id` | Soft-delete user account (`deletedAt`) | Admin |

### Role Management Endpoints (`/api/v1/roles`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/roles` | List all access roles | Admin |
| `GET` | `/api/v1/roles/:id` | Retrieve role details by UUID | Admin |
| `POST` | `/api/v1/roles` | Create custom access role | Admin |
| `PATCH` | `/api/v1/roles/:id` | Update custom role permissions | Admin |
| `DELETE` | `/api/v1/roles/:id` | Soft-delete custom role | Admin |

---

## 4. Future Database Tables

### 1. `roles` Table (`Role` Model)
```prisma
model Role {
  id          String    @id @default(uuid()) @db.Uuid
  name        String    @unique @db.VarChar(50)
  description String?   @db.VarChar(255)
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  users User[]

  @@map("roles")
}
```

### 2. `users` Table (`User` Model)
```prisma
model User {
  id        String    @id @default(uuid()) @db.Uuid
  email     String    @unique @db.VarChar(255)
  password  String    @db.VarChar(255)
  firstName String?   @map("first_name") @db.VarChar(100)
  lastName  String?   @map("last_name") @db.VarChar(100)
  isActive  Boolean   @default(true) @map("is_active")
  roleId    String    @map("role_id") @db.Uuid
  role      Role      @relation(fields: [roleId], references: [id])
  createdAt DateTime  @default(now()) @map("created_at")
  updatedAt DateTime  @updatedAt @map("updated_at")
  deletedAt DateTime? @map("deleted_at")

  @@index([email])
  @@index([roleId])
  @@map("users")
}
```

### 3. `user_sessions` Table (`UserSession` Planned Model)
```prisma
model UserSession {
  id           String    @id @default(uuid()) @db.Uuid
  userId       String    @map("user_id") @db.Uuid
  tokenHash    String    @map("token_hash") @db.VarChar(255)
  userAgent    String?   @map("user_agent") @db.VarChar(255)
  ipAddress    String?   @map("ip_address") @db.VarChar(45)
  expiresAt    DateTime  @map("expires_at")
  createdAt    DateTime  @default(now()) @map("created_at")
  revokedAt    DateTime? @map("revoked_at")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([tokenHash])
  @@map("user_sessions")
}
```

---

## 5. High-Level Authentication & Token Refresh Flow

```
Client (Browser)                 Server (Express API)                 PostgreSQL / DB
   │                                     │                                   │
   │ 1. POST /auth/login (email, pass)   │                                   │
   ├────────────────────────────────────►│                                   │
   │                                     │ 2. Query User & Verify Password   │
   │                                     ├──────────────────────────────────►│
   │                                     │◄──────────────────────────────────┤
   │                                     │ 3. Create Session & Issue Tokens  │
   │ 4. HTTP 200 OK                      ├──────────────────────────────────►│
   │    Body: { accessToken: "JWT" }     │                                   │
   │    Cookie: refresh_token (HttpOnly) │                                   │
   │◄────────────────────────────────────┤                                   │
   │                                     │                                   │
   │ 5. GET /api/v1/protected            │                                   │
   │    Header: Authorization Bearer JWT │                                   │
   ├────────────────────────────────────►│ Verify JWT Signature              │
   │◄────────────────────────────────────┤ Return Protected Resource         │
   │                                     │                                   │
   │ 6. POST /auth/refresh               │                                   │
   │    Cookie: refresh_token            │ Verify Token & Invalidate Old     │
   ├────────────────────────────────────►├──────────────────────────────────►│
   │ 7. HTTP 200 OK (New Token Pair)     │ Issue New Refresh Cookie & Access │
   │◄────────────────────────────────────┤                                   │
```

---

## 6. Security Considerations & Hardening Rules
1. **Password Hashing**: Passwords stored using salted **Argon2id** or **Bcrypt** (cost factor 12+).
2. **Cookie Security**: Refresh tokens placed in `HttpOnly`, `Secure`, `SameSite=Strict` cookies to mitigate XSS and CSRF attacks.
3. **Short-Lived Access Tokens**: Access JWTs expire in 15 minutes to limit window of exposure.
4. **Token Reuse Detection**: Refresh token rotation automatically invalidates the entire session family if a used refresh token is presented.
5. **No Password Exposure**: Password fields stripped in mapping layers (`toUserResponseDto`) before reaching HTTP serialization.
6. **Soft Delete Enforcement**: `deletedAt` field preserved in queries; hard deletes prohibited for user accounts.

---

## 7. Future Enhancements
- Multi-Factor Authentication (MFA / TOTP) support.
- OAuth2 / Social Login integration (GitHub, Google, LinkedIn).
- Account lockout policy after failed login attempts.
- Password reset email workflow with time-limited signed tokens.

---

## 8. User Domain Implementation Specifications

### Responsibilities
- **Domain Entity (`UserEntity`)**: Encapsulates User domain attributes (`id`, `email`, `firstName`, `lastName`, `isActive`, `roleId`) and computed getters (`fullName`, `isDeleted`).
- **Data Persistence (`UserRepository`)**: Inherits generic CRUD functionality from `BaseRepository` and implements `IUserRepository` with custom queries (`findByEmail`, `softDelete`).
- **Domain Business Rules (`UserService`)**: Enforces email uniqueness, handles user profile creation and updates, paginated query execution, and soft deletion without authentication framing.
- **Data Transfer & Sanitization (`toUserResponseDto`)**: Transforms raw database models into secure DTOs excluding hashed passwords.
- **Contract Validation (`createUserSchema`, `updateUserSchema`, `userQuerySchema`)**: Enforces strict Zod schema validation rules for all incoming User payloads and path/query params.

### Dependencies
- `@prisma/client`: `User` and `Role` entity models.
- `src/shared/database/BaseRepository.ts`: Generic database layer base class.
- `src/exceptions/AppError.ts`: Centralized domain exception handling.
- `zod`: Request payload contract validation.

### Future User Domain APIs
- `GET /api/v1/users`: Retrieve paginated list of users with search and filter capabilities.
- `GET /api/v1/users/:id`: Retrieve user profile details by UUID.
- `POST /api/v1/users`: Create a new user record (Admin only).
- `PATCH /api/v1/users/:id`: Update user profile attributes or active status.
- `DELETE /api/v1/users/:id`: Soft-delete user account by setting `deletedAt` timestamp.

---

## 9. Role Domain Implementation Specifications

### Responsibilities
- **Domain Entity (`RoleEntity`)**: Encapsulates Role domain model properties (`id`, `name`, `description`) and computed getters (`isSystemRole`, `isDeleted`).
- **Data Persistence (`RoleRepository`)**: Subclasses `BaseRepository` to inherit generic CRUD operations and implements `IRoleRepository` with model queries (`findByName`, `softDelete`).
- **Domain Business Rules (`RoleService`)**: Handles role creation, name normalization, updates, search queries, and enforces system role immutability protection (prevents deletion or renaming of `ADMIN`, `USER`, `GUEST`).
- **Data Transfer & Sanitization (`toRoleResponseDto`)**: Transforms raw database role models into clean DTOs including computed `isSystemRole` and optional `userCount`.
- **Contract Validation (`createRoleSchema`, `updateRoleSchema`)**: Enforces Zod validation for role names and descriptions.

### Domain Relationships
- **Role ↔ User Relation**: One-to-Many relationship (`Role.users User[]`). Every `User` record references a single `Role` (`User.roleId`).
- **System Protection**: Default system roles (`ADMIN`, `USER`, `GUEST`) are protected at the service boundary against deletion or renaming.

### Future Permission Model & RBAC Integration
- Fine-grained permission scopes defined in `PermissionScope` (`projects:read`, `projects:write`, `blog:read`, `blog:write`, `users:read`, `users:write`, `admin:full`).
- Future RBAC middleware (`requirePermission(scope)`) will evaluate authenticated user roles against route permission requirements.

---

## 10. Password Security Sub-Module Specifications (`src/modules/identity/password/`)

### Responsibilities & Capabilities
- **Salted Hashing (`PasswordService.hash`)**: Hashes plaintext passwords using `bcrypt` with cost factor 12 (`SALT_ROUNDS`).
- **Hash Comparison (`PasswordService.compare`)**: Compares candidate plaintext passwords against stored bcrypt hashes.
- **Complexity Validation (`PasswordService.validateStrength`)**: Evaluates password against Zod schema and regular expressions (minimum 8 characters, maximum 128 characters, uppercase, lowercase, number, special character).
- **Temporary Password Generation (`PasswordService.generateTemporaryPassword`)**: Generates CSPRNG random temporary passwords satisfying complexity constraints using Node.js `crypto` module.

### Dependencies
- `bcrypt` (`^5.1.1`): Native salted password hashing.
- `@types/bcrypt` (`^5.0.2`): TypeScript type definitions.
- `crypto`: Node.js built-in module for CSPRNG random number generation.
- `zod`: Schema validation.

---

## 11. JWT Infrastructure Sub-Module Specifications (`src/modules/identity/jwt/`)

### Responsibilities & Capabilities
- **Access Token Generation (`JWTService.generateAccessToken`)**: Signs short-lived Access JWT tokens containing user identity and role claims (`sub`, `email`, `role`, optional `sessionId`).
- **Refresh Token Generation (`JWTService.generateRefreshToken`)**: Signs long-lived Refresh JWT tokens containing subject ID and session UUID (`sub`, `sessionId`, optional `tokenVersion`).
- **Access Token Verification (`JWTService.verifyAccessToken`)**: Verifies signature and expiration of Access Tokens. Throws `AppError.unauthorized` on invalid or expired tokens.
- **Refresh Token Verification (`JWTService.verifyRefreshToken`)**: Verifies signature and expiration of Refresh Tokens.
- **Token Decoding (`JWTService.decodeToken`)**: Inspects unverified token header and payload claims without verifying cryptographic signatures.
- **Token Pair Generation (`JWTService.generateTokenPair`)**: Helper generating both Access and Refresh tokens in a single call.

### Environment Configuration
- `JWT_SECRET`: Secret key for signing Access Tokens.
- `JWT_REFRESH_SECRET`: Secret key for signing Refresh Tokens.
- `JWT_EXPIRES_IN`: Access token TTL (default: `15m`).
- `JWT_REFRESH_EXPIRES_IN`: Refresh token TTL (default: `7d`).

### Dependencies
- `jsonwebtoken` (`^9.0.2`): JSON Web Token signing and verification library.
- `@types/jsonwebtoken` (`^9.0.5`): TypeScript type definitions.
- `zod`: Payload claims and token string format validation.

---

## 12. Session Infrastructure Sub-Module Specifications (`src/modules/identity/session/`)

### Responsibilities & Capabilities
- **Domain Entity (`SessionEntity`)**: Encapsulates session status getters (`isActive`, `isRevoked`, `isExpired`).
- **Data Persistence (`SessionRepository`)**: Subclasses `BaseRepository` to inherit generic CRUD operations and implements `ISessionRepository` with custom queries (`findByTokenHash`, `findActiveByUserId`, `revokeSession`, `revokeAllUserSessions`).
- **Session Governance (`SessionService`)**: Handles session creation, lookup by ID or token hash, active session retrieval, session validation, single session revocation, and bulk user session revocation.
- **Data Transfer & Transformation (`toSessionResponseDto`)**: Maps raw database `UserSession` records to clean `SessionResponseDto` objects with computed status flags.

### Database Table (`user_sessions`)
- Model: `UserSession` (`id`, `userId`, `tokenHash`, `userAgent`, `ipAddress`, `expiresAt`, `createdAt`, `revokedAt`).
- Migration: Applied via `20260807181747_add_user_sessions`.

### Dependencies
- `@prisma/client`: `UserSession` and `User` relational entity models.
- `src/shared/database/BaseRepository.ts`: Generic database layer base class.
- `src/exceptions/AppError.ts`: Centralized domain exception handling.

---

## 13. Authorization Infrastructure Sub-Module Specifications (`src/modules/identity/authorization/`)

### Responsibilities & Capabilities
- **Role Hierarchy Resolution (`AuthorizationService.hasRoleRank`)**: Evaluates role rank hierarchy ordering (`ADMIN` [100] > `USER` [50] > `GUEST` [10]).
- **Permission Checking (`AuthorizationService.hasPermission`)**: Evaluates single permission scope requirements against user role default permissions (`ROLE_PERMISSIONS`) and custom user permission arrays. Supports wildcard admin overrides (`admin:full`).
- **Multi-Permission Checking (`AuthorizationService.hasPermissions`)**: Evaluates array of required permissions using `requireAll` (AND logic) or `requireAny` (OR logic).
- **Access Enforcement (`AuthorizationService.authorize`)**: Evaluates permission context and throws standardized `AppError.forbidden` exception if evaluation fails.

### Core Mappings & Enums
- **Role Names**: `ADMIN`, `USER`, `GUEST` (`ROLE_NAMES`).
- **Permissions**: `projects:read`, `projects:write`, `projects:delete`, `blog:read`, `blog:write`, `blog:delete`, `skills:read`, `skills:write`, `skills:delete`, `portfolio:read`, `portfolio:write`, `users:read`, `users:write`, `users:delete`, `roles:read`, `roles:write`, `roles:delete`, `admin:full` (`PERMISSIONS`).

### Dependencies
- `src/exceptions/AppError.ts`: Standardized forbidden exception.

---

## 14. Authentication Sub-Module Specifications (`src/modules/identity/auth/`)

### Responsibilities & Capabilities
- **User Validation (`AuthenticationService.validateUser`)**: Validates email and plaintext password candidate against stored bcrypt hashes.
- **User Registration (`AuthenticationService.registerUser`)**: Hashes candidate password, creates user record via `UserService`, creates active session via `SessionService`, and issues JWT token pair via `JWTService`.
- **User Login (`AuthenticationService.loginUser`)**: Authenticates credentials, creates active session record, and issues JWT access and refresh token pair.
- **Session Logout (`AuthenticationService.logoutUser`)**: Revokes active session via `SessionService.revokeSession()`.
- **Session Refresh (`AuthenticationService.refreshSession`)**: Verifies refresh token signature, checks session validity in PostgreSQL, revokes old session, creates new rotated session, and issues new token pair.
- **Session Verification (`AuthenticationService.verifySession`)**: Validates active session state.

### Orchestrated Services
- `UserService`: User creation and email lookups.
- `PasswordService`: Salted password hashing and bcrypt comparison.
- `JWTService`: Access and Refresh JWT token signing and verification.
- `SessionService`: Refresh token session persistence and revocation.
- `AuthorizationService`: Role hierarchy and permission evaluation.








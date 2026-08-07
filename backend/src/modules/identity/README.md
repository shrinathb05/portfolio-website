# Identity Module Architecture & Domain Specification

## 1. Overview
The **Identity Module** (`src/modules/identity/`) encapsulates user authentication, role-based access control (RBAC), credentials management, active web sessions, and account identity operations for the platform.

Following the project's **Feature-Based Modular Architecture**, the module is structured into dedicated, decoupled sub-modules:

```text
src/modules/identity/
├── auth/              # Authentication workflows (JWT, credentials, token rotation)
├── user/              # User account CRUD, profile DTOs, and persistence
├── role/              # Role-Based Access Control (RBAC) and permission scopes
├── session/           # Active refresh token session management and revocation
├── shared/            # Shared identity utilities, password regex, token extractors
├── index.ts           # Root module barrel export
└── README.md          # Identity module master specification
```

---

## 2. Sub-Modules Overview

| Sub-Module | Focus Area | Key Artifacts |
| :--- | :--- | :--- |
| **auth/** | Authentication & JWT | `auth.types.ts`, `auth.constants.ts`, `index.ts`, `README.md` |
| **user/** | User Domain & Account CRUD | `user.types.ts`, `user.constants.ts`, `user.mapper.ts`, `index.ts`, `README.md` |
| **role/** | Role-Based Access Control | `role.types.ts`, `role.constants.ts`, `index.ts`, `README.md` |
| **session/** | Refresh Session Management | `index.ts`, `README.md` |
| **shared/** | Identity Cross-Cutting Helpers | `index.ts`, `README.md` |

---

## 3. Planned APIs
- **Auth**: `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `POST /api/v1/auth/refresh`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`
- **User**: `GET /api/v1/users`, `GET /api/v1/users/:id`, `PATCH /api/v1/users/:id`, `DELETE /api/v1/users/:id`
- **Role**: `GET /api/v1/roles`, `GET /api/v1/roles/:id`, `POST /api/v1/roles`, `PATCH /api/v1/roles/:id`, `DELETE /api/v1/roles/:id`
- **Session**: `GET /api/v1/auth/sessions`, `DELETE /api/v1/auth/sessions/:sessionId`, `DELETE /api/v1/auth/sessions`

---

## 4. Planned Services & Repositories
- Services: `AuthService`, `UserService`, `RoleService`, `SessionService`
- Repositories: `UserRepository`, `RoleRepository`, `SessionRepository` (extending generic `BaseRepository`)

---

## 5. Security & Architectural Principles
1. **Repository Pattern & DIP**: Direct database access is strictly restricted to `repository/`. Services depend on abstract repository interfaces (`IUserRepository`, `IRoleRepository`).
2. **Defense-in-Depth**: Passwords hashed using bcrypt/argon2; Refresh tokens stored in HttpOnly, Secure, SameSite=Strict cookies; Access tokens passed via Authorization Bearer headers.
3. **Data Sanitization**: Password fields stripped via `toUserResponseDto` before JSON response formatting. Soft deletes (`deletedAt`) respected across all database lookups.

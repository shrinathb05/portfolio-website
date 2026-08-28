# User Sub-Module & Architecture Guide

## 1. Purpose
The **User Sub-Module** (`src/modules/identity/user/`) manages platform user accounts, user profiles, credential updates, status management, and identity queries within the Identity Module boundary.

---

## 2. Responsibilities
- Manage CRUD persistence for `User` entity records in PostgreSQL.
- Transform raw database models into secure DTOs excluding hashed passwords via `toUserResponseDto`.
- Provide query filters for administrative user management (pagination, search, filtering by role/status).
- Enforce soft-deletion policies (`deletedAt`) to preserve user audit trails.

---

## 3. Planned APIs
- `GET /api/v1/users`: Retrieve paginated list of users with optional role and search filters.
- `GET /api/v1/users/:id`: Retrieve single user account details by UUID.
- `PATCH /api/v1/users/:id`: Update user profile details or role assignment.
- `DELETE /api/v1/users/:id`: Soft-delete user account by setting `deletedAt` timestamp.
- `PATCH /api/v1/users/:id/password`: Update user password with current password verification.

---

## 4. Planned Services
- `UserService`: Executes domain rules for user profile updates, enforces email uniqueness, handles password updates with hashing, and coordinates data mapping.

---

## 5. Planned Repository
- `UserRepository`: Extends `BaseRepository` from `src/shared/database/BaseRepository.ts` to implement standard CRUD methods (`findById`, `findMany`, `create`, `update`, `delete`, `count`) and domain-specific methods (`findByEmail`).

---

## 6. Planned Validation
- `createUserSchema`: Zod schema validating email, initial role, password strength, and optional profile fields.
- `updateUserSchema`: Zod schema validating allowed profile field updates and role reassignments.
- `userQuerySchema`: Zod schema validating pagination parameters (`page`, `limit`), sorting, and search filters.

---

## 7. Dependencies
- `@prisma/client`: `User` and `Role` PostgreSQL entity models.
- `src/shared/database/BaseRepository.ts`: Abstract generic database access repository.
- `zod`: Request schema validation.

---

## 8. Future Enhancements
- Profile avatar upload integration with Cloud Storage (AWS S3 or Cloudinary).
- User activity audit trail logging (track login history, password changes, profile updates).
- Soft delete restore / recovery administrative endpoints.

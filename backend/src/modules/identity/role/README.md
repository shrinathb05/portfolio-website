# Role Sub-Module & Architecture Guide

## 1. Purpose
The **Role Sub-Module** (`src/modules/identity/role/`) manages Role-Based Access Control (RBAC) definitions, access permission scopes, and role assignments across the platform.

---

## 2. Responsibilities
- Manage CRUD persistence for `Role` entity records in PostgreSQL.
- Maintain system default roles (`ADMIN`, `USER`, `GUEST`).
- Map roles to fine-grained permission scopes for API route authorization middlewares.
- Protect default system roles against invalid deletion or state corruption.

---

## 3. Planned APIs
- `GET /api/v1/roles`: List all system access roles.
- `GET /api/v1/roles/:id`: Retrieve single role details.
- `POST /api/v1/roles`: Create a custom access role (Admin only).
- `PATCH /api/v1/roles/:id`: Update custom role description or permission scopes.
- `DELETE /api/v1/roles/:id`: Soft-delete custom access role.

---

## 4. Planned Services
- `RoleService`: Manages role domain rules, prevents deletion of core system roles (`ADMIN`, `USER`), and validates permission scope assignments.

---

## 5. Planned Repository
- `RoleRepository`: Extends `BaseRepository` from `src/shared/database/BaseRepository.ts` to implement standard CRUD methods (`findById`, `findMany`, `create`, `update`, `delete`, `count`) and domain-specific methods (`findByName`).

---

## 6. Planned Validation
- `createRoleSchema`: Zod schema validating role name uniqueness, length, and description format.
- `updateRoleSchema`: Zod schema validating role description or scope modifications.

---

## 7. Dependencies
- `@prisma/client`: Mapped PostgreSQL `Role` database entity model.
- `src/shared/database/BaseRepository.ts`: Abstract generic database access repository.
- `zod`: Request payload schema validation.

---

## 8. Future Enhancements
- Fine-grained Dynamic Permission Matrix (permission table mapped many-to-many with roles).
- Custom tenant-level or project-level RBAC authorization rules.

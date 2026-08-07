# Authorization Infrastructure Sub-Module & Architecture Guide

## 1. Overview
The **Authorization Infrastructure Sub-Module** (`src/modules/identity/authorization/`) provides Role-Based Access Control (RBAC) evaluation, role hierarchy resolution, and permission governance.

> **Scope Note**: This module provides stateless permission evaluation logic only. It does NOT implement HTTP middleware (`requirePermission`), JWT token extraction, or controller routes.

---

## 2. Key Capabilities
- **Role Hierarchy (`ROLE_HIERARCHY`)**: Rank ordering (`ADMIN` [100] > `USER` [50] > `GUEST` [10]) where higher ranks satisfy lower rank requirements (`hasRoleRank`).
- **Permission Model (`PERMISSIONS`)**: Fine-grained domain permissions (`projects:read`, `projects:write`, `blog:write`, `users:delete`, `admin:full`).
- **Authorization Service (`AuthorizationService`)**: Evaluates permission contexts, wildcard admin privileges (`admin:full`), multi-permission evaluation (`hasPermissions`), and throws standardized `AppError.forbidden` exceptions via `authorize()`.

---

## 3. Usage Example
```typescript
import { authorizationService } from './authorization.service';

const userContext = {
  userId: 'usr_123',
  role: 'USER',
};

// Check single permission
const canReadBlog = authorizationService.hasPermission(userContext, 'blog:read'); // true
const canDeleteUser = authorizationService.hasPermission(userContext, 'users:delete'); // false

// Check role hierarchy rank
const isAtLeastUser = authorizationService.hasRoleRank('ADMIN', 'USER'); // true

// Authorize or throw AppError.forbidden
authorizationService.authorize(userContext, 'projects:read');
```

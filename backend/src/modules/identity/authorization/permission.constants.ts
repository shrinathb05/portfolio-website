/**
 * Identity Module - Fine-Grained System Permission Definitions
 */
export const PERMISSIONS = {
  // Projects domain permissions
  PROJECTS_READ: 'projects:read',
  PROJECTS_WRITE: 'projects:write',
  PROJECTS_DELETE: 'projects:delete',

  // Blog domain permissions
  BLOG_READ: 'blog:read',
  BLOG_WRITE: 'blog:write',
  BLOG_DELETE: 'blog:delete',

  // Skills domain permissions
  SKILLS_READ: 'skills:read',
  SKILLS_WRITE: 'skills:write',
  SKILLS_DELETE: 'skills:delete',

  // Experience & Portfolio permissions
  PORTFOLIO_READ: 'portfolio:read',
  PORTFOLIO_WRITE: 'portfolio:write',

  // User management permissions
  USERS_READ: 'users:read',
  USERS_WRITE: 'users:write',
  USERS_DELETE: 'users:delete',

  // Role & Security permissions
  ROLES_READ: 'roles:read',
  ROLES_WRITE: 'roles:write',
  ROLES_DELETE: 'roles:delete',

  // Master system access
  ADMIN_FULL: 'admin:full',
} as const;

/**
 * Default permission mappings assigned to core system roles.
 */
export const ROLE_PERMISSIONS: Record<string, string[]> = {
  ADMIN: [PERMISSIONS.ADMIN_FULL],
  USER: [
    PERMISSIONS.PROJECTS_READ,
    PERMISSIONS.BLOG_READ,
    PERMISSIONS.SKILLS_READ,
    PERMISSIONS.PORTFOLIO_READ,
  ],
  GUEST: [
    PERMISSIONS.PROJECTS_READ,
    PERMISSIONS.BLOG_READ,
    PERMISSIONS.SKILLS_READ,
    PERMISSIONS.PORTFOLIO_READ,
  ],
};

/**
 * Error messages for the Projects module.
 */
export const PROJECT_ERROR_MESSAGES = {
  NOT_FOUND: 'Project not found',
  SLUG_EXISTS: 'A project with this title or slug already exists',
  INVALID_ID: 'Invalid project ID format',
  TITLE_REQUIRED: 'Project title is required',
  DESCRIPTION_REQUIRED: 'Project description is required',
  INVALID_TECHNOLOGY: 'One or more specified technologies do not exist',
  UNAUTHORIZED: 'Authentication required for project management',
  FORBIDDEN: 'Insufficient permissions to perform project operations',
} as const;

/**
 * Default pagination and sorting options for projects.
 */
export const PROJECT_DEFAULTS = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  DEFAULT_SORT_BY: 'createdAt',
  DEFAULT_SORT_ORDER: 'desc',
} as const;

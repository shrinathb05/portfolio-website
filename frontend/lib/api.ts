/**
 * Centralized API URL resolution utility.
 * Resolves API paths for both self-hosted VPS/Docker (relative paths)
 * and managed cloud environments (Vercel + Render cross-origin URLs).
 */
export function getApiUrl(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
  if (!baseUrl) return path;

  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  // Avoid duplicating /api/v1 if both base URL and path contain it
  if (cleanBase.endsWith('/api/v1') && cleanPath.startsWith('/api/v1')) {
    return `${cleanBase.slice(0, -7)}${cleanPath}`;
  }

  return `${cleanBase}${cleanPath}`;
}

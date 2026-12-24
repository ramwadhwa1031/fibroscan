/**
 * Base-path safe URL helpers for GitHub Pages (works on both custom domains and /repo-name/ subpaths).
 */
export const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export function withBase(path: string): string {
  if (!path) return BASE_URL ? `${BASE_URL}/` : '/';
  if (/^(https?:|mailto:|tel:|#|data:)/.test(path)) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (BASE_URL === '' || BASE_URL === '/') {
    return clean;
  }
  if (clean === BASE_URL || clean.startsWith(`${BASE_URL}/`)) {
    return clean;
  }
  return `${BASE_URL}${clean}`;
}

export function normalizePathname(pathname: string): string {
  let path = pathname || '/';
  if (BASE_URL && BASE_URL !== '/' && path.startsWith(BASE_URL)) {
    path = path.slice(BASE_URL.length) || '/';
  }
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function absoluteUrl(path: string, site?: URL | string): string {
  const origin = site ? site.toString().replace(/\/+$/, '') : 'https://fibroscaninmohali.in';
  const rel = withBase(path);
  return `${origin}${rel.startsWith('/') ? rel : `/${rel}`}`;
}

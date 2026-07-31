// Prefixes root-relative paths with Astro's configured `base`, so links and
// asset references keep working when deployed under a GitHub Pages subpath.
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/';
  const trimmedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const trimmedPath = path.startsWith('/') ? path : `/${path}`;
  return `${trimmedBase}${trimmedPath}` || '/';
}

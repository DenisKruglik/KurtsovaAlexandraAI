/** Prefix a path with Vite's configured base, including GitHub project pages. */
export function sitePath(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

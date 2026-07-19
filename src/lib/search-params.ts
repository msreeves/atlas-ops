/** Shared helpers for URL search-param parsing and patching. */

export function parseEnumParam<T extends string>(
  value: string | null,
  allowed: readonly T[],
  fallback: T | 'all' = 'all',
): T | 'all' {
  if (value && (allowed as readonly string[]).includes(value)) {
    return value as T
  }
  return fallback
}

export function parsePageParam(value: string | null, fallback = 1): number {
  return Math.max(1, Number(value ?? String(fallback)) || fallback)
}

export function patchSearchParams(
  current: URLSearchParams,
  patch: Record<string, string | null>,
): URLSearchParams {
  const next = new URLSearchParams(current)
  Object.entries(patch).forEach(([key, value]) => {
    if (value === null || value === '' || value === 'all') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
  })
  return next
}

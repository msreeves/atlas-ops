/** Tiny helpers for in-memory mock APIs. */

export const delay = (ms = 260) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms)
  })

export function clone<T>(value: T): T {
  return structuredClone(value)
}

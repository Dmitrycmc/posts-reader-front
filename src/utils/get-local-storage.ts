/**
 * Returns `window.localStorage`, or `null` when there is no `window` or the
 * browser forbids access to the storage.
 */
export function getLocalStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

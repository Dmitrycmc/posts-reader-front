/**
 * Reads and parses a JSON value from the storage. Returns `undefined` when the
 * key is missing, the JSON is broken or the storage is unavailable.
 */
export function readJson(storage: Storage, key: string): unknown {
  try {
    const raw = storage.getItem(key);

    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

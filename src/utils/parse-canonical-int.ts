const CANONICAL_INT_PATTERN = /^(0|[1-9]\d*)$/;

export function parseCanonicalInt(
  value: string,
  min: number,
  max: number,
): number | null {
  if (!CANONICAL_INT_PATTERN.test(value)) {
    return null;
  }

  const parsed = Number(value);

  if (!Number.isSafeInteger(parsed) || parsed < min || parsed > max) {
    return null;
  }

  return parsed;
}

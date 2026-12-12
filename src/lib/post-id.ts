import { parseCanonicalInt } from "@/utils/parse-canonical-int";

export const MIN_POST_ID = 1;
// The app does not hard-code the size of the upstream data: ids missing
// upstream get their 404 from getPost returning null.
export const MAX_POST_ID = Number.MAX_SAFE_INTEGER;

export function parsePostId(value: string): number | null {
  return parseCanonicalInt(value, MIN_POST_ID, MAX_POST_ID);
}

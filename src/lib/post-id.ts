import { parseCanonicalInt } from "@/utils/parse-canonical-int";

export const MIN_POST_ID = 1;
export const MAX_POST_ID = 100;

export function parsePostId(value: string): number | null {
  return parseCanonicalInt(value, MIN_POST_ID, MAX_POST_ID);
}

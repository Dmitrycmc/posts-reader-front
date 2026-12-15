import { describe, expect, it } from "vitest";

import { parsePostId } from "@/lib/post-id";

const MAX_SAFE_ID_STRING = String(Number.MAX_SAFE_INTEGER);
const UNSAFE_ID_STRING = String(Number.MAX_SAFE_INTEGER + 1);

describe("parsePostId", () => {
  it.each([
    ["1", 1],
    [MAX_SAFE_ID_STRING, Number.MAX_SAFE_INTEGER],
  ])("parses %j as %i", (input, expected) => {
    expect(parsePostId(input)).toBe(expected);
  });

  it.each(["0", UNSAFE_ID_STRING])("returns null for %j", (input) => {
    expect(parsePostId(input)).toBeNull();
  });
});

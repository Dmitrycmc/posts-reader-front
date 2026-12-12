import { describe, expect, it } from "vitest";

import { normalizeNewlines } from "@/utils/normalize-newlines";

describe("normalizeNewlines", () => {
  it.each([
    ["a\r\nb", "a\nb"],
    ["a\rb", "a\nb"],
    ["a\nb", "a\nb"],
    ["a\r\n\r\nb", "a\n\nb"],
    ["a\r\r\nb", "a\n\nb"],
    ["a\r\nb\rc\nd", "a\nb\nc\nd"],
    ["text without breaks", "text without breaks"],
    ["", ""],
  ])("converts %j to %j", (input, expected) => {
    expect(normalizeNewlines(input)).toBe(expected);
  });
});

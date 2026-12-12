import { describe, expect, it } from "vitest";

import { MAX_POST_ID, MIN_POST_ID, parsePostId } from "@/lib/post-id";

describe("post id bounds", () => {
  it("has MIN_POST_ID of 1 and MAX_POST_ID of 100", () => {
    expect(MIN_POST_ID).toBe(1);
    expect(MAX_POST_ID).toBe(100);
  });
});

describe("parsePostId", () => {
  it.each([
    ["5", 5],
    ["1", 1],
    ["100", 100],
  ])("parses %j as %i", (input, expected) => {
    expect(parsePostId(input)).toBe(expected);
  });

  it.each([
    "0",
    "101",
    "abc",
    "007",
    "5.5",
    "",
    "-1",
    "+5",
    " 5",
    "1e2",
    "0x10",
    "00",
    "99999999999999999999",
  ])("returns null for %j", (input) => {
    expect(parsePostId(input)).toBeNull();
  });
});

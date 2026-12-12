import { describe, expect, it } from "vitest";

import { MAX_POST_ID, MIN_POST_ID, parsePostId } from "@/lib/post-id";

const FIRST_POST_ID = 1;
const FORMER_MAX_POST_ID = 100;
const MAX_SAFE_ID_STRING = String(Number.MAX_SAFE_INTEGER);
const UNSAFE_ID_STRING = String(Number.MAX_SAFE_INTEGER + 1);

describe("post id bounds", () => {
  it("has MIN_POST_ID of 1 and MAX_POST_ID of Number.MAX_SAFE_INTEGER", () => {
    expect(MIN_POST_ID).toBe(FIRST_POST_ID);
    expect(MAX_POST_ID).toBe(Number.MAX_SAFE_INTEGER);
  });
});

describe("parsePostId", () => {
  it.each([
    ["5", 5],
    ["1", FIRST_POST_ID],
    ["100", FORMER_MAX_POST_ID],
    ["101", FORMER_MAX_POST_ID + 1],
    [MAX_SAFE_ID_STRING, Number.MAX_SAFE_INTEGER],
  ])("parses %j as %i", (input, expected) => {
    expect(parsePostId(input)).toBe(expected);
  });

  it.each([
    "0",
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
    UNSAFE_ID_STRING,
  ])("returns null for %j", (input) => {
    expect(parsePostId(input)).toBeNull();
  });
});

import { describe, expect, it } from "vitest";

import { parseCanonicalInt } from "@/utils/parse-canonical-int";

const RANGE_MIN = 1;
const RANGE_MAX = 10;
const ZERO_RANGE_MIN = 0;
const ZERO_RANGE_MAX = 5;

describe("parseCanonicalInt", () => {
  it.each([
    ["1", 1],
    ["5", 5],
    ["10", 10],
  ])("returns %s as %i inside the range", (input, expected) => {
    expect(parseCanonicalInt(input, RANGE_MIN, RANGE_MAX)).toBe(expected);
  });

  it.each(["0", "11"])(
    "returns null for %j just outside the bounds",
    (input) => {
      expect(parseCanonicalInt(input, RANGE_MIN, RANGE_MAX)).toBeNull();
    },
  );

  it.each([
    "abc",
    "007",
    "05",
    "5.5",
    "",
    "-1",
    "+5",
    " 5",
    "5 ",
    "1e1",
    "0x5",
    "00",
  ])("returns null for malformed input %j", (input) => {
    expect(parseCanonicalInt(input, ZERO_RANGE_MIN, RANGE_MAX)).toBeNull();
  });

  it.each([
    ["0", 0],
    ["3", 3],
    ["5", 5],
  ])("accepts %j as %i in a range that includes 0", (input, expected) => {
    expect(parseCanonicalInt(input, ZERO_RANGE_MIN, ZERO_RANGE_MAX)).toBe(
      expected,
    );
  });

  it.each(["6", "-1"])(
    "returns null for %j outside a range with 0",
    (input) => {
      expect(
        parseCanonicalInt(input, ZERO_RANGE_MIN, ZERO_RANGE_MAX),
      ).toBeNull();
    },
  );

  it.each(["99999999999999999999", "9".repeat(400)])(
    "returns null for very large digit string %#",
    (input) => {
      expect(parseCanonicalInt(input, RANGE_MIN, RANGE_MAX)).toBeNull();
    },
  );
});

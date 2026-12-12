import { describe, expect, it } from "vitest";

import { makeSnippet } from "@/utils/snippet";

const ELLIPSIS = "…";
const LARGE_MAX_LENGTH = 100;
const SMALL_MAX_LENGTH = 10;
const BOUNDARY_MAX_LENGTH = 11;
const POST_BODY =
  "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto";

describe("makeSnippet", () => {
  it.each([
    ["hello", SMALL_MAX_LENGTH, "hello"],
    ["abcdefghij", SMALL_MAX_LENGTH, "abcdefghij"],
  ])("returns %j untouched when it fits in %i", (text, max, expected) => {
    expect(makeSnippet(text, max)).toBe(expected);
  });

  it("cuts text that is one char longer than maxLength", () => {
    expect(makeSnippet("abcdefghijk", SMALL_MAX_LENGTH)).toBe("abcdefghij…");
  });

  it("cuts at the last word boundary and drops the partial word", () => {
    expect(makeSnippet("hello world foo", SMALL_MAX_LENGTH)).toBe("hello…");
  });

  it("keeps the full word when the next char after the cut is a space", () => {
    expect(makeSnippet("abcde fghij klm", BOUNDARY_MAX_LENGTH)).toBe(
      "abcde fghij…",
    );
  });

  it("hard cuts text without spaces", () => {
    expect(makeSnippet("abcdefghijklmno", SMALL_MAX_LENGTH)).toBe(
      "abcdefghij…",
    );
  });

  it("collapses newlines, tabs and repeated spaces", () => {
    expect(makeSnippet("a\nb\n\nc  d\te", LARGE_MAX_LENGTH)).toBe("a b c d e");
  });

  it("trims leading and trailing whitespace", () => {
    expect(makeSnippet("  hi there  ", LARGE_MAX_LENGTH)).toBe("hi there");
  });

  it("trims before measuring the length", () => {
    expect(makeSnippet("  abcdefghij  ", SMALL_MAX_LENGTH)).toBe("abcdefghij");
  });

  it.each(["", "   \n\t  "])("returns an empty string for %j", (text) => {
    expect(makeSnippet(text, SMALL_MAX_LENGTH)).toBe("");
  });

  it("builds a snippet from a multi-line post body", () => {
    const normalized = POST_BODY.replace(/\s+/g, " ").trim();
    const result = makeSnippet(POST_BODY, LARGE_MAX_LENGTH);

    expect(result.endsWith(ELLIPSIS)).toBe(true);
    expect(result).not.toContain("\n");

    const body = result.slice(0, -ELLIPSIS.length);
    expect(body.length).toBeLessThanOrEqual(LARGE_MAX_LENGTH);
    expect(normalized.startsWith(body)).toBe(true);
    expect(normalized[body.length]).toBe(" ");
  });
});

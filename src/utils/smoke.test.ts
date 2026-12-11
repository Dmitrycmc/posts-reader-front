import { describe, expect, it } from "vitest";

describe("test runner smoke", () => {
  it("runs a trivial assertion", () => {
    expect(1 + 1).toBe(2);
  });

  it("runs from the src/utils directory", () => {
    expect(import.meta.dirname).toContain("src/utils");
  });
});

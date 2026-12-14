import { describe, expect, it } from "vitest";

import { nextId } from "@/utils/next-id";

describe("nextId", () => {
  it("returns the largest id plus one, whatever the order", () => {
    expect(nextId([{ id: 2 }, { id: 10 }, { id: 1 }])).toBe(11);
  });

  it("starts from one for no items", () => {
    expect(nextId([])).toBe(1);
  });
});

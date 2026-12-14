import { describe, expect, it } from "vitest";

import { sortByIdDescending } from "@/utils/sort-by-id-descending";

describe("sortByIdDescending", () => {
  it("orders items from the largest id to the smallest", () => {
    expect(sortByIdDescending([{ id: 2 }, { id: 10 }, { id: 1 }])).toEqual([
      { id: 10 },
      { id: 2 },
      { id: 1 },
    ]);
  });

  it("does not change the source array", () => {
    const source = [{ id: 1 }, { id: 2 }];

    sortByIdDescending(source);

    expect(source).toEqual([{ id: 1 }, { id: 2 }]);
  });

  it("returns an empty array for no items", () => {
    expect(sortByIdDescending([])).toEqual([]);
  });
});

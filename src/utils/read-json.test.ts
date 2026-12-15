import { describe, expect, it } from "vitest";

import { createStorage } from "@/test-utils/create-storage";
import { readJson } from "@/utils/read-json";

describe("readJson", () => {
  it("returns the parsed value stored under the key", () => {
    const storage = createStorage({ data: '{"list":[1,2]}' });

    expect(readJson(storage, "data")).toEqual({ list: [1, 2] });
  });

  it("returns undefined for a missing key", () => {
    expect(readJson(createStorage(), "data")).toBeUndefined();
  });

  it("returns undefined for broken JSON", () => {
    const storage = createStorage({ data: "{broken" });

    expect(readJson(storage, "data")).toBeUndefined();
  });

  it("returns undefined when the storage is unavailable", () => {
    const storage: Storage = {
      ...createStorage(),
      getItem: () => {
        throw new Error("SecurityError");
      },
    };

    expect(readJson(storage, "data")).toBeUndefined();
  });
});

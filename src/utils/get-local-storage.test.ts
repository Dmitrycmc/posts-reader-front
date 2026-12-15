import { afterEach, describe, expect, it, vi } from "vitest";

import { getLocalStorage } from "@/utils/get-local-storage";

describe("getLocalStorage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the storage", () => {
    const storage = {} as Storage;
    vi.stubGlobal("window", { localStorage: storage });

    expect(getLocalStorage()).toBe(storage);
  });

  it("returns null without window", () => {
    vi.stubGlobal("window", undefined);

    expect(getLocalStorage()).toBeNull();
  });

  it("returns null when access throws", () => {
    vi.stubGlobal("window", {
      get localStorage(): Storage {
        throw new Error("SecurityError");
      },
    });

    expect(getLocalStorage()).toBeNull();
  });
});

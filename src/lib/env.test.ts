import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const DEFAULT_API_BASE_URL = "https://jsonplaceholder.typicode.com";
const CUSTOM_API_BASE_URL = "https://api.example.test";

describe("env", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses the default API_BASE_URL when the variable is unset", async () => {
    vi.stubEnv("API_BASE_URL", undefined);
    const { env } = await import("@/lib/env");
    expect(env.API_BASE_URL).toBe(DEFAULT_API_BASE_URL);
  });

  it("uses the given API_BASE_URL when the variable is set", async () => {
    vi.stubEnv("API_BASE_URL", CUSTOM_API_BASE_URL);
    const { env } = await import("@/lib/env");
    expect(env.API_BASE_URL).toBe(CUSTOM_API_BASE_URL);
  });
});

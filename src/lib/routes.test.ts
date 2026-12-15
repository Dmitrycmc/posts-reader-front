import { describe, expect, it } from "vitest";

import { routes } from "@/lib/routes";

describe("routes", () => {
  it("builds the home path", () => {
    expect(routes.home()).toBe("/");
  });

  it("builds the post path", () => {
    expect(routes.post(5)).toBe("/post-5");
  });

  it("builds the comments path", () => {
    expect(routes.comments(5)).toBe("/post-5-comments");
  });
});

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

  it.each([
    [1, "/post-1"],
    [100, "/post-100"],
  ])("builds the post path for boundary id %i", (id, expected) => {
    expect(routes.post(id)).toBe(expected);
  });

  it.each([
    [1, "/post-1-comments"],
    [100, "/post-100-comments"],
  ])("builds the comments path for boundary id %i", (id, expected) => {
    expect(routes.comments(id)).toBe(expected);
  });

  it.each([1, 5, 42, 100])(
    "builds the comments path as the post path plus -comments for id %i",
    (id) => {
      expect(routes.comments(id)).toBe(`${routes.post(id)}-comments`);
    },
  );
});

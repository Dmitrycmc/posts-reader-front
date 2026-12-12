import { describe, expect, it } from "vitest";
import { z } from "zod";

import { postSchema } from "@/lib/api/posts/schema";

const postFixture = {
  userId: 10,
  id: 97,
  title: "quas fugiat ut perspiciatis vero provident",
  body: "eum non blanditiis soluta porro quibusdam voluptas\nvel voluptatem qui placeat dolores qui velit aut\nvel inventore aut cumque culpa explicabo aliquid at\nperspiciatis est et voluptatem dignissimos dolor itaque sit nam",
};

describe("response schemas", () => {
  describe("real jsonplaceholder fixtures", () => {
    it("parses a post", () => {
      expect(postSchema.parse(postFixture)).toEqual(postFixture);
    });
  });

  describe("missing required field", () => {
    it("rejects a post without title", () => {
      const { title: _title, ...rest } = postFixture;
      expect(postSchema.safeParse(rest).success).toBe(false);
    });
  });

  describe("wrong type", () => {
    it("rejects a post with string id", () => {
      expect(postSchema.safeParse({ ...postFixture, id: "97" }).success).toBe(
        false,
      );
    });
  });

  describe("arrays", () => {
    it("parses an array of posts", () => {
      const list = [postFixture, { ...postFixture, id: 98 }];
      expect(z.array(postSchema).parse(list)).toEqual(list);
    });
  });
});

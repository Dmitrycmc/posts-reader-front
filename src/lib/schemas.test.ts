import { describe, expect, it } from "vitest";
import { z } from "zod";

import { commentSchema, createdCommentSchema, postSchema } from "@/lib/schemas";

const postFixture = {
  userId: 10,
  id: 97,
  title: "quas fugiat ut perspiciatis vero provident",
  body: "eum non blanditiis soluta porro quibusdam voluptas\nvel voluptatem qui placeat dolores qui velit aut\nvel inventore aut cumque culpa explicabo aliquid at\nperspiciatis est et voluptatem dignissimos dolor itaque sit nam",
};

const commentFixture = {
  postId: 1,
  id: 1,
  name: "id labore ex et quam laborum",
  email: "Eliseo@gardner.biz",
  body: "laudantium enim quasi est quidem magnam voluptate ipsam eos\ntempora quo necessitatibus\ndolor quam autem quasi\nreiciendis et nam sapiente accusantium",
};

const createdCommentFixture = {
  name: "Test",
  email: "test@example.com",
  body: "Hello",
  postId: "1",
  id: 501,
};

describe("response schemas", () => {
  describe("real jsonplaceholder fixtures", () => {
    it("parses a post", () => {
      expect(postSchema.parse(postFixture)).toEqual(postFixture);
    });

    it("parses a comment", () => {
      expect(commentSchema.parse(commentFixture)).toEqual(commentFixture);
    });

    it("parses a created comment (POST response)", () => {
      expect(createdCommentSchema.parse(createdCommentFixture)).toEqual(
        createdCommentFixture,
      );
    });
  });

  describe("missing required field", () => {
    it("rejects a post without title", () => {
      const { title: _title, ...rest } = postFixture;
      expect(postSchema.safeParse(rest).success).toBe(false);
    });

    it("rejects a comment without email", () => {
      const { email: _email, ...rest } = commentFixture;
      expect(commentSchema.safeParse(rest).success).toBe(false);
    });

    it("rejects a created comment without id", () => {
      const { id: _id, ...rest } = createdCommentFixture;
      expect(createdCommentSchema.safeParse(rest).success).toBe(false);
    });
  });

  describe("wrong type", () => {
    it("rejects a post with string id", () => {
      expect(postSchema.safeParse({ ...postFixture, id: "97" }).success).toBe(
        false,
      );
    });

    it("rejects a comment with string postId", () => {
      expect(
        commentSchema.safeParse({ ...commentFixture, postId: "1" }).success,
      ).toBe(false);
    });

    it("rejects a created comment with numeric postId", () => {
      expect(
        createdCommentSchema.safeParse({ ...createdCommentFixture, postId: 1 })
          .success,
      ).toBe(false);
    });
  });

  describe("arrays", () => {
    it("parses an array of posts", () => {
      const list = [postFixture, { ...postFixture, id: 98 }];
      expect(z.array(postSchema).parse(list)).toEqual(list);
    });

    it("parses an array of comments", () => {
      const list = [commentFixture, { ...commentFixture, id: 2 }];
      expect(z.array(commentSchema).parse(list)).toEqual(list);
    });
  });
});

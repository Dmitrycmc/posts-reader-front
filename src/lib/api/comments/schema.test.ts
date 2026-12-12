import { describe, expect, it } from "vitest";
import { z } from "zod";

import { commentSchema, createdCommentSchema } from "@/lib/api/comments/schema";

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
    it("parses an array of comments", () => {
      const list = [commentFixture, { ...commentFixture, id: 2 }];
      expect(z.array(commentSchema).parse(list)).toEqual(list);
    });
  });
});

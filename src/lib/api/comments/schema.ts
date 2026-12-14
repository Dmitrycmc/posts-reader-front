import { z } from "zod";

// Shapes captured from real jsonplaceholder responses on 2026-12-12.
export const commentSchema = z.object({
  postId: z.number(),
  id: z.number(),
  name: z.string(),
  email: z.string(),
  body: z.string(),
});

// POST /posts/{id}/comments response: postId is a string, id is always 501.
export const createdCommentSchema = z.object({
  name: z.string(),
  email: z.string(),
  body: z.string(),
  postId: z.string(),
  id: z.number(),
});

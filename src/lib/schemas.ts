import { z } from "zod";

import type { Comment, CreatedComment, Post } from "@/types/api";

export const postSchema: z.ZodType<Post> = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export const commentSchema: z.ZodType<Comment> = z.object({
  postId: z.number(),
  id: z.number(),
  name: z.string(),
  email: z.string(),
  body: z.string(),
});

export const createdCommentSchema: z.ZodType<CreatedComment> = z.object({
  name: z.string(),
  email: z.string(),
  body: z.string(),
  postId: z.string(),
  id: z.number(),
});

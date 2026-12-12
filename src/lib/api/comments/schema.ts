import { z } from "zod";

import type { Comment, CreatedComment } from "@/types/api";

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

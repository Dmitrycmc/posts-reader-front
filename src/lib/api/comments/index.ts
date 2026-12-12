import { cache } from "react";
import { z } from "zod";

import { commentSchema, createdCommentSchema } from "@/lib/api/comments/schema";
import { httpRequest } from "@/lib/api/http";
import type { Comment, CreatedComment, NewComment } from "@/types/api";

const commentsSchema = z.array(commentSchema);

// Wrapped in cache(): the timeout signal in httpRequest disables Next's fetch
// dedupe, so repeated calls within one render would otherwise refetch.
export const getComments = cache(async (postId: number): Promise<Comment[]> => {
  const data = await httpRequest(`/posts/${postId}/comments`);
  return commentsSchema.parse(data);
});

export async function postComment(
  postId: number,
  data: NewComment,
): Promise<CreatedComment> {
  const response = await httpRequest(`/posts/${postId}/comments`, {
    method: "POST",
    body: data,
  });
  return createdCommentSchema.parse(response);
}

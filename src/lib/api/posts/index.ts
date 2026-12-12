import { cache } from "react";
import { z } from "zod";

import { ApiError, httpRequest } from "@/lib/api/http";
import { postSchema } from "@/lib/api/posts/schema";
import type { Post } from "@/types/api";

const STATUS_NOT_FOUND = 404;

const postsSchema = z.array(postSchema);

export async function getPosts(start: number, limit: number): Promise<Post[]> {
  const data = await httpRequest(`/posts?_start=${start}&_limit=${limit}`);
  return postsSchema.parse(data);
}

// Wrapped in cache(): the timeout signal in httpRequest disables Next's fetch
// dedupe, so the page and generateMetadata would otherwise fetch twice.
export const getPost = cache(async (id: number): Promise<Post | null> => {
  try {
    const data = await httpRequest(`/posts/${id}`);
    return postSchema.parse(data);
  } catch (error) {
    if (error instanceof ApiError && error.status === STATUS_NOT_FOUND) {
      return null;
    }
    throw error;
  }
});

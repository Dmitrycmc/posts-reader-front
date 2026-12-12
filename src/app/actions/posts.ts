"use server";

import { getPosts } from "@/lib/api/posts";
import { POSTS_PAGE_SIZE } from "@/lib/constants";
import { MAX_POST_ID } from "@/lib/post-id";
import type { Post } from "@/types/api";

const MIN_OFFSET = 0;
// One extra post tells whether another page exists (not exported: "use server" files export only async functions)
const LOOKAHEAD_COUNT = 1;

export async function loadMorePosts(
  offset: number,
): Promise<{ posts: Post[]; hasMore: boolean }> {
  if (
    !Number.isInteger(offset) ||
    offset < MIN_OFFSET ||
    offset >= MAX_POST_ID
  ) {
    throw new Error("Invalid offset");
  }

  const fetched = await getPosts(offset, POSTS_PAGE_SIZE + LOOKAHEAD_COUNT);

  return {
    posts: fetched.slice(0, POSTS_PAGE_SIZE),
    hasMore: fetched.length > POSTS_PAGE_SIZE,
  };
}

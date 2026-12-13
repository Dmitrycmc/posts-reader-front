import { notFound } from "next/navigation";

import { getPost } from "@/lib/api/posts";
import { parsePostId } from "@/lib/post-id";
import type { Post } from "@/types/api";

export async function getPostOrNotFound(id: string): Promise<Post> {
  const postId = parsePostId(id);
  if (postId === null) notFound();

  const post = await getPost(postId);
  if (post === null) notFound();

  return post;
}

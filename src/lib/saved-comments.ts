import { commentSchema } from "@/lib/api/comments/schema";
import type { Comment } from "@/types/api";
import { readJson } from "@/utils/read-json";

const STORAGE_KEY_PREFIX = "posts-reader:comments:";

function getStorageKey(postId: number): string {
  return `${STORAGE_KEY_PREFIX}${postId}`;
}

export function readSavedComments(storage: Storage, postId: number): Comment[] {
  const stored = readJson(storage, getStorageKey(postId));

  if (!Array.isArray(stored)) {
    return [];
  }

  return stored.flatMap((item) => {
    const result = commentSchema.safeParse(item);

    return result.success ? [result.data] : [];
  });
}

export function appendSavedComment(
  storage: Storage,
  postId: number,
  comment: Comment,
): void {
  const comments = [...readSavedComments(storage, postId), comment];

  try {
    storage.setItem(getStorageKey(postId), JSON.stringify(comments));
  } catch {
    // Saving is best effort: a full or unavailable storage is ignored.
  }
}

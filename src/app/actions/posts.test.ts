import { beforeEach, describe, expect, it, vi } from "vitest";

import { loadMorePosts } from "@/app/actions/posts";
import { getPosts } from "@/lib/api/posts";
import { POSTS_PAGE_SIZE } from "@/lib/constants";
import { MAX_POST_ID } from "@/lib/post-id";
import type { Post } from "@/types/api";

vi.mock("@/lib/api/posts");

const SHORT_BATCH_SIZE = 4;
const LOOKAHEAD_BATCH_SIZE = POSTS_PAGE_SIZE + 1;
const EMPTY_BATCH_SIZE = 0;
const MIN_OFFSET = 0;
const MAX_OFFSET = MAX_POST_ID - 1;
const NEXT_PAGE_OFFSET = POSTS_PAGE_SIZE;
const NEGATIVE_OFFSET = -1;
const FRACTIONAL_OFFSET = 1.5;
const OFFSET_ABOVE_MAX = MAX_POST_ID + 1;
const INVALID_OFFSETS = [
  NEGATIVE_OFFSET,
  FRACTIONAL_OFFSET,
  Number.NaN,
  MAX_POST_ID,
  OFFSET_ABOVE_MAX,
  Number.POSITIVE_INFINITY,
];

function buildPosts(count: number): Post[] {
  return Array.from({ length: count }, (_, index) => ({
    userId: 1,
    id: index + 1,
    title: `title ${index + 1}`,
    body: `body ${index + 1}`,
  }));
}

describe("loadMorePosts", () => {
  const getPostsMock = vi.mocked(getPosts);

  beforeEach(() => {
    getPostsMock.mockReset();
  });

  it("returns hasMore true and drops the lookahead post", async () => {
    const fetched = buildPosts(LOOKAHEAD_BATCH_SIZE);
    const lookaheadPost = fetched[POSTS_PAGE_SIZE];
    getPostsMock.mockResolvedValue(fetched);

    const result = await loadMorePosts(MIN_OFFSET);

    expect(result.hasMore).toBe(true);
    expect(result.posts).toEqual(fetched.slice(0, POSTS_PAGE_SIZE));
    expect(result.posts).toHaveLength(POSTS_PAGE_SIZE);
    expect(result.posts.map((post) => post.id)).not.toContain(lookaheadPost.id);
  });

  it("returns hasMore false for an exactly full page", async () => {
    const posts = buildPosts(POSTS_PAGE_SIZE);
    getPostsMock.mockResolvedValue(posts);

    await expect(loadMorePosts(MIN_OFFSET)).resolves.toEqual({
      posts,
      hasMore: false,
    });
  });

  it("returns hasMore false for a short batch", async () => {
    const posts = buildPosts(SHORT_BATCH_SIZE);
    getPostsMock.mockResolvedValue(posts);

    await expect(loadMorePosts(MIN_OFFSET)).resolves.toEqual({
      posts,
      hasMore: false,
    });
  });

  it("returns hasMore false for an empty batch", async () => {
    getPostsMock.mockResolvedValue(buildPosts(EMPTY_BATCH_SIZE));

    await expect(loadMorePosts(MIN_OFFSET)).resolves.toEqual({
      posts: [],
      hasMore: false,
    });
  });

  it("requests one extra post of lookahead from getPosts", async () => {
    getPostsMock.mockResolvedValue(buildPosts(SHORT_BATCH_SIZE));

    await loadMorePosts(NEXT_PAGE_OFFSET);

    expect(getPostsMock).toHaveBeenCalledTimes(1);
    expect(getPostsMock).toHaveBeenCalledWith(
      NEXT_PAGE_OFFSET,
      LOOKAHEAD_BATCH_SIZE,
    );
  });

  it.each([MIN_OFFSET, MAX_OFFSET])(
    "accepts the boundary offset %i",
    async (offset) => {
      getPostsMock.mockResolvedValue(buildPosts(SHORT_BATCH_SIZE));

      await expect(loadMorePosts(offset)).resolves.toBeDefined();
      expect(getPostsMock).toHaveBeenCalledWith(offset, LOOKAHEAD_BATCH_SIZE);
    },
  );

  it.each(INVALID_OFFSETS)(
    "rejects the invalid offset %s without calling getPosts",
    async (offset) => {
      await expect(loadMorePosts(offset)).rejects.toThrow();
      expect(getPostsMock).not.toHaveBeenCalled();
    },
  );

  it("propagates an error from getPosts", async () => {
    const error = new Error("upstream failed");
    getPostsMock.mockRejectedValue(error);

    await expect(loadMorePosts(MIN_OFFSET)).rejects.toBe(error);
  });
});

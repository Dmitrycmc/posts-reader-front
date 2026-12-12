"use client";

import { useState, useTransition } from "react";

import { loadMorePosts } from "@/app/actions/posts";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { ru } from "@/messages/ru";
import type { Post } from "@/types/api";

type PostsListProps = {
  initialPosts: Post[];
  initialHasMore: boolean;
};

export function PostsList({ initialPosts, initialHasMore }: PostsListProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [hasError, setHasError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleShowMore() {
    setHasError(false);
    startTransition(async () => {
      try {
        const result = await loadMorePosts(posts.length);
        // State updates after an await must be wrapped in a new transition.
        startTransition(() => {
          setPosts((current) => [...current, ...result.posts]);
          setHasMore(result.hasMore);
        });
      } catch {
        startTransition(() => {
          setHasError(true);
        });
      }
    });
  }

  return (
    <>
      <ul
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        aria-busy={isPending}
      >
        {posts.map((post) => (
          <li key={post.id} className="min-w-0">
            <PostCard post={post} />
          </li>
        ))}
      </ul>
      {hasError && (
        <p role="alert" className="mt-4 text-destructive">
          {ru.posts.loadError}
        </p>
      )}
      {hasMore && (
        <div className="mt-6 flex justify-center">
          <Button onClick={handleShowMore} disabled={isPending}>
            {isPending ? ru.posts.loading : ru.posts.showMore}
          </Button>
        </div>
      )}
    </>
  );
}

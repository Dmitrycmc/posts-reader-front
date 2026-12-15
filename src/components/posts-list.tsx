"use client";

import { useState, useTransition } from "react";

import { loadMorePosts } from "@/app/actions/posts";
import { useMessages } from "@/components/locale-provider";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import type { AuthorNames } from "@/lib/get-author-names";
import type { Post } from "@/types/api";

type PostsListProps = {
  initialPosts: Post[];
  initialHasMore: boolean;
  authorNames: AuthorNames;
};

export function PostsList({
  initialPosts,
  initialHasMore,
  authorNames,
}: PostsListProps) {
  const messages = useMessages();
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
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
        aria-busy={isPending}
      >
        {posts.map((post) => (
          <li key={post.id} className="min-w-0">
            <PostCard post={post} authorName={authorNames[post.userId]} />
          </li>
        ))}
      </ul>
      {hasError && (
        <p role="alert" className="mt-4 text-destructive">
          {messages.posts.loadError}
        </p>
      )}
      {hasMore && (
        <div className="mt-6 flex justify-center">
          <Button onClick={handleShowMore} loading={isPending}>
            {isPending ? messages.posts.loading : messages.posts.showMore}
          </Button>
        </div>
      )}
    </>
  );
}

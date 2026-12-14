import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SNIPPET_MAX_LENGTH } from "@/lib/constants";
import { routes } from "@/lib/routes";
import { ru } from "@/messages/ru";
import type { Post } from "@/types/api";
import { makeSnippet } from "@/utils/snippet";

type PostCardProps = {
  post: Post;
  authorName?: string;
};

export function PostCard({ post, authorName }: PostCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="break-words">
          <h2>{post.title}</h2>
        </CardTitle>
        {authorName && (
          <p className="text-sm text-muted-foreground">
            {ru.post.author(authorName)}
          </p>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="break-words text-muted-foreground">
          {makeSnippet(post.body, SNIPPET_MAX_LENGTH)}
        </p>
        <Link
          href={routes.post(post.id)}
          className="mt-auto w-fit rounded-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {ru.posts.readMore}
          <span className="sr-only">: {post.title}</span>
        </Link>
      </CardContent>
    </Card>
  );
}

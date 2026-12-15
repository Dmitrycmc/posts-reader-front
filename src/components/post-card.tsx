"use client";

import Link from "next/link";

import { useMessages } from "@/components/locale-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SNIPPET_MAX_LENGTH } from "@/lib/constants";
import { routes } from "@/lib/routes";
import type { Post } from "@/types/api";
import { makeSnippet } from "@/utils/snippet";

type PostCardProps = {
  post: Post;
  authorName?: string;
};

export function PostCard({ post, authorName }: PostCardProps) {
  const messages = useMessages();
  return (
    <Card className="relative h-full transition-[color,background-color,box-shadow] motion-reduce:transition-none hover:bg-muted/50 hover:ring-primary/50 has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring">
      <CardHeader>
        <CardTitle className="break-words transition-colors motion-reduce:transition-none group-hover/card:text-primary group-has-[a:focus-visible]/card:text-primary">
          <h2>
            {/* The pseudo-element stretches the link over the whole card. */}
            <Link
              href={routes.post(post.id)}
              className="outline-none after:absolute after:inset-0"
            >
              {post.title}
            </Link>
          </h2>
        </CardTitle>
        {authorName && (
          <p className="text-sm text-muted-foreground">
            {messages.post.author(authorName)}
          </p>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="break-words text-muted-foreground">
          {makeSnippet(post.body, SNIPPET_MAX_LENGTH)}
        </p>
      </CardContent>
    </Card>
  );
}

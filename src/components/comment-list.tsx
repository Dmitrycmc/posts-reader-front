"use client";

import { useMessages } from "@/components/locale-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Comment } from "@/types/api";

type CommentListProps = {
  comments: Comment[];
  // This many first items are new and take focus when they appear.
  newCount: number;
};

// Declared outside the component: a stable ref callback runs only on mount.
function focusOnMount(element: HTMLElement | null) {
  element?.focus();
}

export function CommentList({ comments, newCount }: CommentListProps) {
  const messages = useMessages();
  if (comments.length === 0) {
    return <p className="text-muted-foreground">{messages.comments.empty}</p>;
  }

  return (
    <ul className="flex flex-col gap-3 sm:gap-4">
      {comments.map((comment, index) => {
        const isNew = index < newCount;
        return (
          <li
            key={comment.id}
            ref={isNew ? focusOnMount : undefined}
            tabIndex={isNew ? -1 : undefined}
            className="rounded-xl outline-none focus:ring-3 focus:ring-ring/50"
          >
            <Card>
              <CardHeader>
                <CardTitle className="break-words">{comment.name}</CardTitle>
                <p className="text-sm break-all text-muted-foreground">
                  {comment.email}
                </p>
              </CardHeader>
              <CardContent>
                <p className="break-words whitespace-pre-line">
                  {comment.body}
                </p>
              </CardContent>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

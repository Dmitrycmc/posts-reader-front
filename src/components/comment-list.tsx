import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ru } from "@/messages/ru";
import type { Comment } from "@/types/api";

type CommentListProps = {
  comments: Comment[];
  // Items from this index on are new and take focus when they appear.
  focusFromIndex: number;
};

// Declared outside the component: a stable ref callback runs only on mount.
function focusOnMount(element: HTMLElement | null) {
  element?.focus();
}

export function CommentList({ comments, focusFromIndex }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="text-muted-foreground">{ru.comments.empty}</p>;
  }

  return (
    <ul className="flex flex-col gap-4">
      {comments.map((comment, index) => {
        const isNew = index >= focusFromIndex;
        return (
          // The API gives every new comment the same id; the list is append-only.
          <li
            key={`${comment.id}-${index}`}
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

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ru } from "@/messages/ru";
import type { Comment } from "@/types/api";

export function CommentList({ comments }: { comments: Comment[] }) {
  if (comments.length === 0) {
    return <p className="text-muted-foreground">{ru.comments.empty}</p>;
  }

  return (
    <ul className="flex flex-col gap-4">
      {comments.map((comment) => (
        <li key={comment.id}>
          <Card>
            <CardHeader>
              <CardTitle className="break-words">{comment.name}</CardTitle>
              <p className="text-sm break-all text-muted-foreground">
                {comment.email}
              </p>
            </CardHeader>
            <CardContent>
              <p className="break-words whitespace-pre-line">{comment.body}</p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

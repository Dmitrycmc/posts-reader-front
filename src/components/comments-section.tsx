"use client";

import { startTransition, useActionState, useState } from "react";

import { submitComment, type SubmitCommentState } from "@/app/actions/comments";
import { CommentForm } from "@/components/comment-form";
import { CommentList } from "@/components/comment-list";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ru } from "@/messages/ru";
import type { Comment } from "@/types/api";
import { nextId } from "@/utils/next-id";
import { readFormText } from "@/utils/read-form-text";
import { sortByIdDescending } from "@/utils/sort-by-id-descending";

const IDLE_STATE: SubmitCommentState = { status: "idle" };

type CommentsSectionProps = {
  postId: number;
  initialComments: Comment[];
};

export function CommentsSection({
  postId,
  initialComments,
}: CommentsSectionProps) {
  const [addedComments, setAddedComments] = useState<Comment[]>([]);

  // A client function, not `submitComment.bind(null, postId)`: with the bound
  // Server Action, a POST without JavaScript hangs the Next 16.5.1 server.
  // The unused first parameter is the previous state passed by useActionState.
  async function submit(
    _prevState: SubmitCommentState,
    formData: FormData,
  ): Promise<SubmitCommentState> {
    let result: SubmitCommentState;
    try {
      result = await submitComment(postId, formData);
    } catch (error) {
      // The call itself failed (e.g. network): keep the form and typed values.
      console.error(error);
      return {
        status: "failed",
        values: {
          name: readFormText(formData, "name"),
          email: readFormText(formData, "email"),
          body: readFormText(formData, "body"),
        },
      };
    }
    if (result.status === "success") {
      // State updates after an await must be wrapped in a new transition.
      startTransition(() => {
        // The API answers every POST with the same id, so assign our own.
        setAddedComments((current) => [
          { ...result.comment, id: nextId([...initialComments, ...current]) },
          ...current,
        ]);
      });
    }
    return result;
  }

  const [state, formAction, isPending] = useActionState(submit, IDLE_STATE);

  // Newest first: added comments are already in that order.
  const comments = [...addedComments, ...sortByIdDescending(initialComments)];

  return (
    <>
      {/* Tinted, so the form stands apart from the comment cards below. */}
      <Card className="bg-muted/60 [&_input]:bg-background [&_textarea]:bg-background">
        <CardHeader>
          <h2 className="text-xl font-semibold">{ru.commentForm.heading}</h2>
        </CardHeader>
        <CardContent>
          <CommentForm
            state={state}
            formAction={formAction}
            isPending={isPending}
          />
        </CardContent>
      </Card>
      {/* The live region must exist before its text changes. */}
      <p role="status" aria-live="polite" className="sr-only">
        {addedComments.length > 0 && ru.comments.added(comments.length)}
      </p>
      <div className="mt-8">
        <CommentList comments={comments} newCount={addedComments.length} />
      </div>
    </>
  );
}

"use client";

import { startTransition, useActionState, useState } from "react";

import { submitComment, type SubmitCommentState } from "@/app/actions/comments";
import { CommentForm } from "@/components/comment-form";
import { CommentList } from "@/components/comment-list";
import { ru } from "@/messages/ru";
import type { Comment } from "@/types/api";
import { readFormText } from "@/utils/read-form-text";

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
        setAddedComments((current) => [...current, result.comment]);
      });
    }
    return result;
  }

  const [state, formAction, isPending] = useActionState(submit, IDLE_STATE);

  const comments = [...initialComments, ...addedComments];

  return (
    <>
      <CommentList
        comments={comments}
        focusFromIndex={initialComments.length}
      />
      {/* The live region must exist before its text changes. */}
      <p role="status" aria-live="polite" className="sr-only">
        {addedComments.length > 0 && ru.comments.added(comments.length)}
      </p>
      <h2 className="mt-8 mb-4 text-xl font-semibold">
        {ru.commentForm.heading}
      </h2>
      <CommentForm
        state={state}
        formAction={formAction}
        isPending={isPending}
      />
    </>
  );
}

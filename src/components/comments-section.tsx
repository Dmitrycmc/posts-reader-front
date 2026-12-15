"use client";

import {
  startTransition,
  useActionState,
  useState,
  useSyncExternalStore,
} from "react";

import { submitComment, type SubmitCommentState } from "@/app/actions/comments";
import { CommentForm } from "@/components/comment-form";
import { CommentList } from "@/components/comment-list";
import { useMessages } from "@/components/locale-provider";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { appendSavedComment, readSavedComments } from "@/lib/saved-comments";
import type { Comment } from "@/types/api";
import { getLocalStorage } from "@/utils/get-local-storage";
import { nextId } from "@/utils/next-id";
import { noop } from "@/utils/noop";
import { readFormText } from "@/utils/read-form-text";
import { sortByIdDescending } from "@/utils/sort-by-id-descending";

const IDLE_STATE: SubmitCommentState = { status: "idle" };
const NO_COMMENTS: Comment[] = [];

// Saved comments change only through this component, so nothing to listen to.
function subscribeToNothing() {
  return noop;
}

function readStoredComments(postId: number): Comment[] {
  const storage = getLocalStorage();
  return storage ? readSavedComments(storage, postId) : NO_COMMENTS;
}

type CommentsSectionProps = {
  postId: number;
  initialComments: Comment[];
};

export function CommentsSection({
  postId,
  initialComments,
}: CommentsSectionProps) {
  const messages = useMessages();
  const [addedComments, setAddedComments] = useState<Comment[]>([]);

  // Read once per mount: comments added later are in `addedComments`.
  const [getSavedSnapshot] = useState(() => {
    let snapshot: Comment[] | undefined;
    return () => (snapshot ??= readStoredComments(postId));
  });
  // The server snapshot is also used for hydration, so the markup matches.
  const savedComments = useSyncExternalStore(
    subscribeToNothing,
    getSavedSnapshot,
    () => NO_COMMENTS,
  );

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
      // The API answers every POST with the same id, so assign our own. The
      // storage is read again: another tab may have saved comments since mount.
      const id = nextId([
        ...initialComments,
        ...readStoredComments(postId),
        ...savedComments,
        ...addedComments,
      ]);
      const comment = { ...result.comment, id };
      // Saved outside the state updater, which React may call twice.
      const storage = getLocalStorage();
      if (storage) {
        appendSavedComment(storage, postId, comment);
      }
      // State updates after an await must be wrapped in a new transition.
      startTransition(() => {
        setAddedComments((current) => [comment, ...current]);
      });
    }
    return result;
  }

  const [state, formAction, isPending] = useActionState(submit, IDLE_STATE);

  // Newest first: added comments are already in that order.
  const comments = [
    ...addedComments,
    ...sortByIdDescending(savedComments),
    ...sortByIdDescending(initialComments),
  ];

  return (
    <>
      {/* Tinted, so the form stands apart from the comment cards below. */}
      <Card className="bg-primary/5 ring-primary/20 [--card-spacing:--spacing(3)] sm:[--card-spacing:--spacing(4)] [&_input]:bg-background [&_textarea]:bg-background">
        <CardHeader>
          <h2 className="text-lg sm:text-xl font-semibold">
            {messages.commentForm.heading}
          </h2>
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
        {addedComments.length > 0 && messages.comments.added(comments.length)}
      </p>
      <div className="mt-6 sm:mt-8">
        <CommentList comments={comments} newCount={addedComments.length} />
      </div>
    </>
  );
}

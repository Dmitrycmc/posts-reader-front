"use server";

import { postComment } from "@/lib/api/comments";
import { createCommentFormSchema } from "@/lib/api/comments/form-schema";
import { getLocale } from "@/lib/get-locale";
import { MIN_POST_ID } from "@/lib/post-id";
import { DEFAULT_LOCALE, getMessages, type Locale } from "@/messages";
import type { Comment, NewComment } from "@/types/api";
import { firstFieldErrors } from "@/utils/first-field-errors";
import { readFormText } from "@/utils/read-form-text";

type CommentFieldErrors = Partial<Record<keyof NewComment, string>>;

export type SubmitCommentState =
  | { status: "idle" }
  | { status: "success"; comment: Comment }
  | { status: "invalid"; fieldErrors: CommentFieldErrors; values: NewComment }
  | { status: "failed"; values: NewComment };

export async function submitComment(
  postId: number,
  formData: FormData,
): Promise<SubmitCommentState> {
  const values: NewComment = {
    name: readFormText(formData, "name"),
    email: readFormText(formData, "email"),
    body: readFormText(formData, "body"),
  };

  if (!Number.isSafeInteger(postId) || postId < MIN_POST_ID) {
    return { status: "failed", values };
  }

  let locale: Locale = DEFAULT_LOCALE;
  try {
    locale = await getLocale();
  } catch {
    // `cookies()` throws outside a request scope; keep the default locale.
  }

  const parsed = createCommentFormSchema(getMessages(locale)).safeParse(values);
  if (!parsed.success) {
    return {
      status: "invalid",
      fieldErrors: firstFieldErrors(parsed.error),
      values,
    };
  }

  try {
    const { id, name, email, body } = await postComment(postId, parsed.data);
    return { status: "success", comment: { postId, id, name, email, body } };
  } catch (error) {
    console.error(error);
    return { status: "failed", values };
  }
}

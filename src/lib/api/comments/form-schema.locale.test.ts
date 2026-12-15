import { describe, expect, it } from "vitest";

import {
  COMMENT_NAME_MAX_LENGTH,
  commentFormSchema,
  createCommentFormSchema,
} from "@/lib/api/comments/form-schema";
import { en } from "@/messages/en";
import { ru } from "@/messages/ru";

const validInput = {
  name: "Test",
  email: "test@example.com",
  body: "Hello",
};

function messagesOf(
  schema: typeof commentFormSchema,
  input: Record<string, string>,
) {
  const result = schema.safeParse({ ...validInput, ...input });
  return (result.error?.issues ?? []).map(({ message }) => message);
}

describe("createCommentFormSchema", () => {
  it("reports English errors for the en messages", () => {
    const schema = createCommentFormSchema(en);

    expect(messagesOf(schema, { name: "" })).toEqual([
      en.commentForm.errors.required,
    ]);
    expect(messagesOf(schema, { email: "not-an-email" })).toEqual([
      en.commentForm.errors.invalidEmail,
    ]);
    expect(
      messagesOf(schema, { name: "a".repeat(COMMENT_NAME_MAX_LENGTH + 1) }),
    ).toEqual([en.commentForm.errors.tooLong(COMMENT_NAME_MAX_LENGTH)]);
  });

  it("reports Russian errors for the ru messages", () => {
    const schema = createCommentFormSchema(ru);

    expect(messagesOf(schema, { name: "" })).toEqual([
      ru.commentForm.errors.required,
    ]);
    expect(messagesOf(schema, { email: "not-an-email" })).toEqual([
      ru.commentForm.errors.invalidEmail,
    ]);
    expect(
      messagesOf(schema, { name: "a".repeat(COMMENT_NAME_MAX_LENGTH + 1) }),
    ).toEqual([ru.commentForm.errors.tooLong(COMMENT_NAME_MAX_LENGTH)]);
  });

  it("keeps the default commentFormSchema in Russian", () => {
    expect(messagesOf(commentFormSchema, { name: "" })).toEqual([
      ru.commentForm.errors.required,
    ]);
    expect(messagesOf(commentFormSchema, { email: "not-an-email" })).toEqual([
      ru.commentForm.errors.invalidEmail,
    ]);
    expect(
      messagesOf(commentFormSchema, {
        name: "a".repeat(COMMENT_NAME_MAX_LENGTH + 1),
      }),
    ).toEqual([ru.commentForm.errors.tooLong(COMMENT_NAME_MAX_LENGTH)]);
  });
});

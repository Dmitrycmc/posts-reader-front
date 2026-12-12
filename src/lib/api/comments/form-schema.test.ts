import { describe, expect, expectTypeOf, it } from "vitest";
import { z } from "zod";

import {
  COMMENT_BODY_MAX_LENGTH,
  COMMENT_EMAIL_MAX_LENGTH,
  COMMENT_NAME_MAX_LENGTH,
  commentFormSchema,
} from "@/lib/api/comments/form-schema";
import { ru } from "@/messages/ru";
import type { NewComment } from "@/types/api";

type Field = keyof NewComment;

const FIELDS: Field[] = ["name", "email", "body"];
const EMAIL_DOMAIN = "@example.com";
const PADDING = " \n\t ";

const validInput: NewComment = {
  name: "Test",
  email: "test@example.com",
  body: "Hello",
};

const textOfLength = (length: number) => "a".repeat(length);
const emailOfLength = (length: number) =>
  textOfLength(length - EMAIL_DOMAIN.length) + EMAIL_DOMAIN;

const limitCases = [
  { field: "name", limit: COMMENT_NAME_MAX_LENGTH, build: textOfLength },
  { field: "email", limit: COMMENT_EMAIL_MAX_LENGTH, build: emailOfLength },
  { field: "body", limit: COMMENT_BODY_MAX_LENGTH, build: textOfLength },
] as const;

function issuesOf(input: unknown) {
  const result = commentFormSchema.safeParse(input);
  return (result.error?.issues ?? []).map(({ path, message }) => ({
    path,
    message,
  }));
}

describe("commentFormSchema", () => {
  describe("valid input", () => {
    it("returns trimmed values", () => {
      const result = commentFormSchema.safeParse({
        name: `${PADDING}${validInput.name}${PADDING}`,
        email: `${PADDING}${validInput.email}${PADDING}`,
        body: `${PADDING}${validInput.body}${PADDING}`,
      });

      expect(result.success).toBe(true);
      expect(result.data).toEqual(validInput);
      expectTypeOf<
        z.output<typeof commentFormSchema>
      >().toEqualTypeOf<NewComment>();
    });

    it("keeps newlines inside body", () => {
      const body = "first line\nsecond line\n\nthird line";
      const result = commentFormSchema.safeParse({
        ...validInput,
        body: `\n${body}\n`,
      });

      expect(result.success).toBe(true);
      expect(result.data?.body).toBe(body);
    });
  });

  describe.each(FIELDS)("required %s", (field) => {
    it.each(["", "   ", PADDING])("reports only required for %j", (value) => {
      expect(issuesOf({ ...validInput, [field]: value })).toEqual([
        { path: [field], message: ru.commentForm.errors.required },
      ]);
    });
  });

  describe("email format", () => {
    it.each(["not-an-email", "a@b"])("rejects %j", (email) => {
      expect(issuesOf({ ...validInput, email })).toEqual([
        { path: ["email"], message: ru.commentForm.errors.invalidEmail },
      ]);
    });
  });

  describe.each(limitCases)("length of $field", ({ field, limit, build }) => {
    it("accepts exactly the limit", () => {
      const value = build(limit);
      const result = commentFormSchema.safeParse({
        ...validInput,
        [field]: value,
      });

      expect(value).toHaveLength(limit);
      expect(result.success).toBe(true);
      expect(result.data?.[field]).toBe(value);
    });

    it("rejects the limit plus one", () => {
      const value = build(limit + 1);

      expect(value).toHaveLength(limit + 1);
      expect(issuesOf({ ...validInput, [field]: value })).toEqual([
        { path: [field], message: ru.commentForm.errors.tooLong(limit) },
      ]);
    });

    it("applies the limit after trim", () => {
      const value = build(limit);
      const result = commentFormSchema.safeParse({
        ...validInput,
        [field]: `${PADDING}${value}${PADDING}`,
      });

      expect(result.success).toBe(true);
      expect(result.data?.[field]).toBe(value);
    });
  });

  describe("length of body with CRLF line breaks", () => {
    const lineBreak = "\n";
    const submittedLineBreak = "\r\n";
    const bodyWithBreaks = (length: number) => {
      const lineLength = Math.floor(length / 2);
      return (
        textOfLength(lineLength) +
        lineBreak +
        textOfLength(length - lineLength - lineBreak.length)
      );
    };
    const submit = (body: string) => ({
      ...validInput,
      body: body.replaceAll(lineBreak, submittedLineBreak),
    });

    it("accepts exactly the limit counted with LF", () => {
      const body = bodyWithBreaks(COMMENT_BODY_MAX_LENGTH);
      const result = commentFormSchema.safeParse(submit(body));

      expect(body).toHaveLength(COMMENT_BODY_MAX_LENGTH);
      expect(result.success).toBe(true);
      expect(result.data?.body).toBe(body);
      expect(result.data?.body).toHaveLength(COMMENT_BODY_MAX_LENGTH);
    });

    it("rejects the limit plus one counted with LF", () => {
      const body = bodyWithBreaks(COMMENT_BODY_MAX_LENGTH + 1);

      expect(body).toHaveLength(COMMENT_BODY_MAX_LENGTH + 1);
      expect(issuesOf(submit(body))).toEqual([
        {
          path: ["body"],
          message: ru.commentForm.errors.tooLong(COMMENT_BODY_MAX_LENGTH),
        },
      ]);
    });
  });

  // Guards the fixtures above: a long address must fail only because of length.
  it("builds long email fixtures that z.email() accepts", () => {
    for (const length of [
      COMMENT_EMAIL_MAX_LENGTH,
      COMMENT_EMAIL_MAX_LENGTH + 1,
    ]) {
      expect(z.email().safeParse(emailOfLength(length)).success).toBe(true);
    }
  });

  describe.each(FIELDS)("untrusted %s", (field) => {
    it.each([42, null, { value: "text" }])(
      "rejects the non-string value %j",
      (value) => {
        const issues = issuesOf({ ...validInput, [field]: value });

        expect(issues.map(({ path }) => path)).toEqual([[field]]);
      },
    );

    it("rejects a missing field", () => {
      const { [field]: _omitted, ...rest } = validInput;
      const issues = issuesOf(rest);

      expect(issues.map(({ path }) => path)).toEqual([[field]]);
    });
  });
});

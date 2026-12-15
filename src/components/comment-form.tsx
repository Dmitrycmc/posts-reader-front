"use client";

import { useEffect, type ReactNode } from "react";

import type { SubmitCommentState } from "@/app/actions/comments";
import { useMessages } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  COMMENT_BODY_MAX_LENGTH,
  COMMENT_EMAIL_MAX_LENGTH,
  COMMENT_NAME_MAX_LENGTH,
} from "@/lib/api/comments/form-schema";
import type { NewComment } from "@/types/api";

type FieldName = keyof NewComment;

// Visual order of the fields, used to pick the first invalid one.
const FIELD_ORDER: FieldName[] = ["name", "email", "body"];

type CommentFormProps = {
  state: SubmitCommentState;
  formAction: (formData: FormData) => void;
  isPending: boolean;
};

const getFieldId = (name: FieldName) => `comment-${name}`;
const getErrorId = (name: FieldName) => `${getFieldId(name)}-error`;

function Field({
  name,
  label,
  error,
  children,
}: {
  name: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={getFieldId(name)} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={getErrorId(name)} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function CommentForm({
  state,
  formAction,
  isPending,
}: CommentFormProps) {
  const messages = useMessages();
  const fieldErrors = state.status === "invalid" ? state.fieldErrors : {};
  const values =
    state.status === "invalid" || state.status === "failed"
      ? state.values
      : undefined;

  // Every submit yields a new state object, so identical errors refocus too.
  // Waits for the pending state to end: a disabled field cannot take focus.
  useEffect(() => {
    if (isPending || state.status !== "invalid") {
      return;
    }
    const invalidField = FIELD_ORDER.find((name) => state.fieldErrors[name]);
    if (invalidField) {
      document.getElementById(getFieldId(invalidField))?.focus();
    }
  }, [state, isPending]);

  // React resets the form after the action, so typed values come back as defaults.
  const getFieldProps = (name: FieldName) => ({
    id: getFieldId(name),
    name,
    defaultValue: values?.[name] ?? "",
    "aria-invalid": Boolean(fieldErrors[name]),
    "aria-describedby": fieldErrors[name] ? getErrorId(name) : undefined,
  });

  return (
    <form action={formAction} noValidate>
      <fieldset
        disabled={isPending}
        className="flex min-w-0 flex-col gap-3 sm:gap-4"
      >
        {/* One row where there is room, stacked on narrow screens. */}
        <div className="grid items-start gap-3 sm:grid-cols-2 sm:gap-4">
          <Field
            name="name"
            label={messages.commentForm.nameLabel}
            error={fieldErrors.name}
          >
            <Input
              {...getFieldProps("name")}
              autoComplete="name"
              maxLength={COMMENT_NAME_MAX_LENGTH}
            />
          </Field>
          <Field
            name="email"
            label={messages.commentForm.emailLabel}
            error={fieldErrors.email}
          >
            <Input
              {...getFieldProps("email")}
              type="email"
              autoComplete="email"
              maxLength={COMMENT_EMAIL_MAX_LENGTH}
            />
          </Field>
        </div>
        <Field
          name="body"
          label={messages.commentForm.bodyLabel}
          error={fieldErrors.body}
        >
          <Textarea
            {...getFieldProps("body")}
            autoComplete="off"
            maxLength={COMMENT_BODY_MAX_LENGTH}
          />
        </Field>
        {/* Unmounted while pending so a repeated failure is announced again. */}
        {state.status === "failed" && !isPending && (
          <p role="alert" className="text-destructive">
            {messages.commentForm.submitError}
          </p>
        )}
        <Button
          type="submit"
          loading={isPending}
          className="w-full sm:w-auto sm:self-start"
        >
          {isPending
            ? messages.commentForm.submitting
            : messages.commentForm.submit}
        </Button>
      </fieldset>
    </form>
  );
}

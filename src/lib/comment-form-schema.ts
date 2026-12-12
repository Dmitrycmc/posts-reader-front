import { z } from "zod";

import { ru } from "@/messages/ru";
import type { NewComment } from "@/types/api";
import { normalizeNewlines } from "@/utils/normalize-newlines";

export const COMMENT_NAME_MAX_LENGTH = 100;
export const COMMENT_EMAIL_MAX_LENGTH = 254;
export const COMMENT_BODY_MAX_LENGTH = 1000;

const { errors } = ru.commentForm;

// `abort` stops the following checks, so every invalid field gets one issue.
const requiredText = (maxLength: number) =>
  z
    .string({ error: errors.required })
    .overwrite(normalizeNewlines)
    .trim()
    .nonempty({ error: errors.required, abort: true })
    .max(maxLength, { error: errors.tooLong(maxLength), abort: true });

export const commentFormSchema = z.object({
  name: requiredText(COMMENT_NAME_MAX_LENGTH),
  email: requiredText(COMMENT_EMAIL_MAX_LENGTH).check(
    z.email({ error: errors.invalidEmail }),
  ),
  body: requiredText(COMMENT_BODY_MAX_LENGTH),
}) satisfies z.ZodType<NewComment>;

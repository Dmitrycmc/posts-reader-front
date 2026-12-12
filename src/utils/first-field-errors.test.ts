import { describe, expect, it } from "vitest";
import { z } from "zod";

import { firstFieldErrors } from "@/utils/first-field-errors";

const MIN_CODE_LENGTH = 3;
const TOO_SHORT_MESSAGE = "too short";
const DIGITS_ONLY_MESSAGE = "digits only";
const TITLE_MESSAGE = "title required";
const NESTED_MESSAGE = "city required";
const FORM_MESSAGE = "form is inconsistent";

const schema = z.object({
  code: z
    .string()
    .min(MIN_CODE_LENGTH, TOO_SHORT_MESSAGE)
    .regex(/^\d+$/, DIGITS_ONLY_MESSAGE),
  title: z.string().min(1, TITLE_MESSAGE),
});

function getError<T>(testSchema: z.ZodType<T>, input: unknown): z.ZodError<T> {
  const result = testSchema.safeParse(input);
  if (result.success) {
    throw new Error("Expected the input to be invalid");
  }
  return result.error;
}

describe("firstFieldErrors", () => {
  it("returns the first message of every invalid field", () => {
    const error = getError(schema, { code: "a", title: "" });

    expect(firstFieldErrors(error)).toStrictEqual({
      code: TOO_SHORT_MESSAGE,
      title: TITLE_MESSAGE,
    });
  });

  it("omits valid fields", () => {
    const error = getError(schema, { code: "123", title: "" });

    expect(firstFieldErrors(error)).toStrictEqual({ title: TITLE_MESSAGE });
  });

  it("reports a nested issue under its top-level field", () => {
    const nestedSchema = z.object({
      address: z.object({ city: z.string().min(1, NESTED_MESSAGE) }),
    });
    const error = getError(nestedSchema, { address: { city: "" } });

    expect(firstFieldErrors(error)).toStrictEqual({ address: NESTED_MESSAGE });
  });

  it("does not report a form-level issue as a field", () => {
    const refinedSchema = schema.refine(() => false, FORM_MESSAGE);
    const error = getError(refinedSchema, { code: "123", title: "ok" });

    expect(firstFieldErrors(error)).toStrictEqual({});
  });
});

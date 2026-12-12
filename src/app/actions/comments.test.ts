import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { submitComment, type SubmitCommentState } from "@/app/actions/comments";
import { postComment } from "@/lib/api/comments";
import { ApiError } from "@/lib/api/http";
import { ru } from "@/messages/ru";
import type { CreatedComment } from "@/types/api";

vi.mock("@/lib/api/comments");

const POST_ID = 7;
const CREATED_COMMENT_ID = 501;
const SERVER_ERROR_STATUS = 500;
const API_ERROR_MESSAGE = "upstream exploded";
const INVALID_POST_IDS = [0, -1, 1.5, Number.NaN];
const IDLE_STATE: SubmitCommentState = { status: "idle" };

const VALID_FIELDS = {
  name: "Jane Doe",
  email: "jane@example.com",
  body: "Nice post",
};

const PADDED_FIELDS = {
  name: `  ${VALID_FIELDS.name}  `,
  email: ` ${VALID_FIELDS.email} `,
  body: `\n${VALID_FIELDS.body}\n`,
};

// Differs from the submitted data to prove the result is built from the response.
const CREATED_COMMENT: CreatedComment = {
  postId: String(POST_ID),
  id: CREATED_COMMENT_ID,
  name: "Stored name",
  email: "stored@example.com",
  body: "Stored body",
};

function buildFormData(fields: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }
  return formData;
}

describe("submitComment", () => {
  const postCommentMock = vi.mocked(postComment);

  beforeEach(() => {
    postCommentMock.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.mocked(console.error).mockRestore();
  });

  it("returns field errors and the submitted values for invalid input", async () => {
    const fields = {
      name: "   ",
      email: " not-an-email ",
      body: VALID_FIELDS.body,
    };

    const result = await submitComment(
      POST_ID,
      IDLE_STATE,
      buildFormData(fields),
    );

    expect(result).toStrictEqual({
      status: "invalid",
      fieldErrors: {
        name: ru.commentForm.errors.required,
        email: ru.commentForm.errors.invalidEmail,
      },
      values: fields,
    });
    expect(postCommentMock).not.toHaveBeenCalled();
  });

  it("returns invalid with an empty value for a missing field", async () => {
    const { name, email } = VALID_FIELDS;

    const result = await submitComment(
      POST_ID,
      IDLE_STATE,
      buildFormData({ name, email }),
    );

    expect(result).toStrictEqual({
      status: "invalid",
      fieldErrors: { body: ru.commentForm.errors.required },
      values: { name, email, body: "" },
    });
    expect(postCommentMock).not.toHaveBeenCalled();
  });

  it("passes the trimmed values to postComment and returns the created comment", async () => {
    postCommentMock.mockResolvedValue(CREATED_COMMENT);

    const result = await submitComment(
      POST_ID,
      IDLE_STATE,
      buildFormData(PADDED_FIELDS),
    );

    expect(postCommentMock).toHaveBeenCalledTimes(1);
    expect(postCommentMock).toHaveBeenCalledWith(POST_ID, VALID_FIELDS);
    expect(result).toStrictEqual({
      status: "success",
      comment: { ...CREATED_COMMENT, postId: POST_ID },
    });
  });

  it("passes CRLF line breaks in the body to postComment as LF", async () => {
    postCommentMock.mockResolvedValue(CREATED_COMMENT);

    await submitComment(
      POST_ID,
      IDLE_STATE,
      buildFormData({ ...VALID_FIELDS, body: "first\r\nsecond" }),
    );

    expect(postCommentMock).toHaveBeenCalledWith(POST_ID, {
      ...VALID_FIELDS,
      body: "first\nsecond",
    });
  });

  it("returns failed with the submitted values and hides the API error", async () => {
    postCommentMock.mockRejectedValue(
      new ApiError(API_ERROR_MESSAGE, SERVER_ERROR_STATUS),
    );

    const result = await submitComment(
      POST_ID,
      IDLE_STATE,
      buildFormData(PADDED_FIELDS),
    );

    expect(result).toStrictEqual({ status: "failed", values: PADDED_FIELDS });
    expect(JSON.stringify(result)).not.toContain(API_ERROR_MESSAGE);
  });

  it("logs the error caught from postComment", async () => {
    const error = new ApiError(API_ERROR_MESSAGE, SERVER_ERROR_STATUS);
    postCommentMock.mockRejectedValue(error);

    const result = await submitComment(
      POST_ID,
      IDLE_STATE,
      buildFormData(VALID_FIELDS),
    );

    expect(vi.mocked(console.error).mock.calls.flat()).toContain(error);
    expect(result).toStrictEqual({ status: "failed", values: VALID_FIELDS });
  });

  it.each(INVALID_POST_IDS)(
    "returns failed for the invalid postId %s without calling postComment",
    async (postId) => {
      const result = await submitComment(
        postId,
        IDLE_STATE,
        buildFormData(VALID_FIELDS),
      );

      expect(result).toStrictEqual({ status: "failed", values: VALID_FIELDS });
      expect(postCommentMock).not.toHaveBeenCalled();
    },
  );
});

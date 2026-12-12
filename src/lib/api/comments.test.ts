import { beforeEach, describe, expect, it, vi } from "vitest";
import { ZodError } from "zod";

import { getComments, postComment } from "@/lib/api/comments";
import { ApiError, httpRequest } from "@/lib/api/http";

vi.mock("@/lib/api/http", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api/http")>()),
  httpRequest: vi.fn(),
}));

const STATUS_SERVER_ERROR = 500;
const POST_ID = 5;

const comment = {
  postId: 1,
  id: 1,
  name: "id labore ex et quam laborum",
  email: "Eliseo@gardner.biz",
  body: "laudantium enim quasi est quidem magnam voluptate ipsam eos\ntempora quo necessitatibus",
};

const newComment = {
  name: "Test",
  email: "test@example.com",
  body: "Hello",
};

const createdComment = { ...newComment, postId: "1", id: 501 };

describe("getComments", () => {
  const requestMock = vi.mocked(httpRequest);

  beforeEach(() => {
    requestMock.mockReset();
  });

  it("builds the URL and returns comments", async () => {
    requestMock.mockResolvedValue([comment]);

    await expect(getComments(POST_ID)).resolves.toEqual([comment]);
    expect(requestMock).toHaveBeenCalledWith(`/posts/${POST_ID}/comments`);
  });

  it("returns an empty array as is", async () => {
    requestMock.mockResolvedValue([]);

    await expect(getComments(POST_ID)).resolves.toEqual([]);
  });

  it("rejects with ZodError on invalid data", async () => {
    requestMock.mockResolvedValue([{ ...comment, email: 1 }]);

    await expect(getComments(POST_ID)).rejects.toBeInstanceOf(ZodError);
  });

  it("propagates ApiError", async () => {
    const error = new ApiError("x", STATUS_SERVER_ERROR);
    requestMock.mockRejectedValue(error);

    await expect(getComments(POST_ID)).rejects.toBe(error);
  });
});

describe("postComment", () => {
  const requestMock = vi.mocked(httpRequest);

  beforeEach(() => {
    requestMock.mockReset();
  });

  it("posts the data and returns the created comment", async () => {
    requestMock.mockResolvedValue(createdComment);

    await expect(postComment(POST_ID, newComment)).resolves.toEqual(
      createdComment,
    );
    expect(requestMock).toHaveBeenCalledWith(`/posts/${POST_ID}/comments`, {
      method: "POST",
      body: newComment,
    });
  });

  it("rejects with ZodError when postId is a number", async () => {
    requestMock.mockResolvedValue({ ...createdComment, postId: 1 });

    await expect(postComment(POST_ID, newComment)).rejects.toBeInstanceOf(
      ZodError,
    );
  });
});

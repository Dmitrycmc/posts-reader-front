import { beforeEach, describe, expect, it, vi } from "vitest";
import { ZodError } from "zod";

import { ApiError, httpRequest } from "@/lib/api/http";
import { getPost, getPosts } from "@/lib/api/posts";

vi.mock("@/lib/api/http", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api/http")>()),
  httpRequest: vi.fn(),
}));

const STATUS_NOT_FOUND = 404;
const STATUS_SERVER_ERROR = 500;
const POST_ID = 5;
const PAGE_START = 0;
const PAGE_LIMIT = 12;

const post = {
  userId: 10,
  id: 97,
  title: "quas fugiat ut perspiciatis vero provident",
  body: "eum non blanditiis soluta porro quibusdam voluptas\nvel voluptatem qui placeat dolores qui velit aut",
};

describe("getPosts", () => {
  const requestMock = vi.mocked(httpRequest);

  beforeEach(() => {
    requestMock.mockReset();
  });

  it("calls the exact URL and returns the validated list", async () => {
    requestMock.mockResolvedValue([post]);

    await expect(getPosts(PAGE_START, PAGE_LIMIT)).resolves.toEqual([post]);
    expect(requestMock).toHaveBeenCalledWith(
      `/posts?_start=${PAGE_START}&_limit=${PAGE_LIMIT}`,
    );
  });

  it("rejects with ZodError on an invalid element", async () => {
    requestMock.mockResolvedValue([post, { ...post, id: "97" }]);

    await expect(getPosts(PAGE_START, PAGE_LIMIT)).rejects.toBeInstanceOf(
      ZodError,
    );
  });
});

describe("getPost", () => {
  const requestMock = vi.mocked(httpRequest);

  beforeEach(() => {
    requestMock.mockReset();
  });

  it("builds the URL and returns the post", async () => {
    requestMock.mockResolvedValue(post);

    await expect(getPost(POST_ID)).resolves.toEqual(post);
    expect(requestMock).toHaveBeenCalledWith(`/posts/${POST_ID}`);
  });

  it("returns null on a 404 ApiError", async () => {
    requestMock.mockRejectedValue(new ApiError("x", STATUS_NOT_FOUND));

    await expect(getPost(POST_ID)).resolves.toBeNull();
  });

  it("rethrows a 500 ApiError", async () => {
    const error = new ApiError("x", STATUS_SERVER_ERROR);
    requestMock.mockRejectedValue(error);

    await expect(getPost(POST_ID)).rejects.toBe(error);
  });

  it("rethrows an ApiError with null status", async () => {
    const error = new ApiError("x", null);
    requestMock.mockRejectedValue(error);

    await expect(getPost(POST_ID)).rejects.toBe(error);
  });

  it("rejects with ZodError on an invalid payload", async () => {
    requestMock.mockResolvedValue({ id: 1 });

    await expect(getPost(POST_ID)).rejects.toBeInstanceOf(ZodError);
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError, httpRequest } from "@/lib/api/http";
import { REQUEST_TIMEOUT_MS, REVALIDATE_SECONDS } from "@/lib/constants";

const DEFAULT_BASE_URL = "https://jsonplaceholder.typicode.com";
const CUSTOM_BASE_URL = "https://api.example.test";
const POST_PATH = "/posts/1";
const STATUS_OK = 200;
const STATUS_NOT_FOUND = 404;
const STATUS_SERVER_ERROR = 500;

const jsonResponse = (data: unknown, status = STATUS_OK) =>
  new Response(JSON.stringify(data), { status });

describe("httpRequest", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("returns parsed JSON on an ok response", async () => {
    const data = { id: 1, title: "hello" };
    fetchMock.mockResolvedValue(jsonResponse(data));

    await expect(httpRequest(POST_PATH)).resolves.toEqual(data);
  });

  it.each([STATUS_SERVER_ERROR, STATUS_NOT_FOUND])(
    "throws ApiError with status %i on a non-2xx response",
    async (status) => {
      fetchMock.mockResolvedValue(jsonResponse({}, status));

      const error = await httpRequest(POST_PATH).catch((e: unknown) => e);

      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).status).toBe(status);
    },
  );

  it("passes an AbortSignal timeout to fetch", async () => {
    fetchMock.mockResolvedValue(jsonResponse({}));

    await httpRequest(POST_PATH);

    const init = fetchMock.mock.calls[0][1];
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(REQUEST_TIMEOUT_MS).toBeGreaterThan(0);
  });

  it("throws ApiError with null status when the request times out", async () => {
    const cause = new DOMException("timeout", "TimeoutError");
    fetchMock.mockRejectedValue(cause);

    const error = await httpRequest(POST_PATH).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBeNull();
    expect((error as ApiError).cause).toBe(cause);
  });

  it("throws ApiError with null status on a network error", async () => {
    const cause = new TypeError("fetch failed");
    fetchMock.mockRejectedValue(cause);

    const error = await httpRequest(POST_PATH).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBeNull();
    expect((error as ApiError).cause).toBe(cause);
  });

  it("builds the GET url from the default base and path", async () => {
    fetchMock.mockResolvedValue(jsonResponse({}));

    await httpRequest(POST_PATH);

    expect(fetchMock.mock.calls[0][0]).toBe(`${DEFAULT_BASE_URL}${POST_PATH}`);
    expect(fetchMock.mock.calls[0][1].method).toBe("GET");
  });

  it("uses the custom base url from API_BASE_URL", async () => {
    vi.stubEnv("API_BASE_URL", CUSTOM_BASE_URL);
    vi.resetModules();
    const { httpRequest: freshHttpRequest } = await import("@/lib/api/http");
    fetchMock.mockResolvedValue(jsonResponse({}));

    await freshHttpRequest(POST_PATH);

    expect(fetchMock.mock.calls[0][0]).toBe(`${CUSTOM_BASE_URL}${POST_PATH}`);
  });

  it("passes next.revalidate on GET", async () => {
    fetchMock.mockResolvedValue(jsonResponse({}));

    await httpRequest(POST_PATH);

    expect(fetchMock.mock.calls[0][1].next).toEqual({
      revalidate: REVALIDATE_SECONDS,
    });
  });

  it("sends a JSON POST with no-store cache and no revalidate", async () => {
    const body = { title: "t", body: "b" };
    fetchMock.mockResolvedValue(jsonResponse({}));

    await httpRequest("/posts", { method: "POST", body });

    const init = fetchMock.mock.calls[0][1];
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "Content-Type": "application/json" });
    expect(init.body).toBe(JSON.stringify(body));
    expect(init.cache).toBe("no-store");
    expect(init.next).toBeUndefined();
  });
});

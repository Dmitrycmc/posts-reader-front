import { REQUEST_TIMEOUT_MS, REVALIDATE_SECONDS } from "@/lib/constants";
import { env } from "@/lib/env";

export class ApiError extends Error {
  readonly status: number | null;

  constructor(
    message: string,
    status: number | null,
    options?: { cause?: unknown },
  ) {
    super(message, options);
    this.name = "ApiError";
    this.status = status;
  }
}

type HttpRequestInit = {
  method?: "GET" | "POST";
  body?: unknown;
};

export async function httpRequest(
  path: string,
  init: HttpRequestInit = {},
): Promise<unknown> {
  const { method = "GET", body } = init;
  const url = `${env.API_BASE_URL}${path}`;
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);

  const requestInit: RequestInit & { next?: { revalidate: number } } =
    method === "POST"
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal,
          cache: "no-store",
        }
      : {
          method: "GET",
          signal,
          next: { revalidate: REVALIDATE_SECONDS },
        };

  let response: Response;
  try {
    response = await fetch(url, requestInit);
  } catch (error) {
    throw new ApiError(`Request failed: ${method} ${path}`, null, {
      cause: error,
    });
  }

  if (!response.ok) {
    throw new ApiError(
      `Request failed with status ${response.status}: ${method} ${path}`,
      response.status,
    );
  }

  try {
    return (await response.json()) as unknown;
  } catch (error) {
    throw new ApiError(
      `Invalid JSON in response: ${method} ${path}`,
      response.status,
      { cause: error },
    );
  }
}

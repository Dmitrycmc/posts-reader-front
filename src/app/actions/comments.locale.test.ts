import { cookies } from "next/headers";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { submitComment } from "@/app/actions/comments";
import { postComment } from "@/lib/api/comments";
import { en } from "@/messages/en";
import { ru } from "@/messages/ru";

vi.mock("@/lib/api/comments");
vi.mock("next/headers", () => ({ cookies: vi.fn() }));

const POST_ID = 7;
const LOCALE_COOKIE = "locale";

const INVALID_FIELDS = {
  name: "   ",
  email: " not-an-email ",
  body: "Nice post",
};

function buildFormData(fields: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }
  return formData;
}

function mockCookies(values: Record<string, string>) {
  vi.mocked(cookies).mockResolvedValue({
    get: (name: string) =>
      name in values ? { name, value: values[name] } : undefined,
  } as unknown as Awaited<ReturnType<typeof cookies>>);
}

describe("submitComment locale", () => {
  beforeEach(() => {
    vi.mocked(cookies).mockReset();
    vi.mocked(postComment).mockReset();
  });

  it("returns English field errors for the en locale cookie", async () => {
    mockCookies({ [LOCALE_COOKIE]: "en" });

    const result = await submitComment(POST_ID, buildFormData(INVALID_FIELDS));

    expect(result).toStrictEqual({
      status: "invalid",
      fieldErrors: {
        name: en.commentForm.errors.required,
        email: en.commentForm.errors.invalidEmail,
      },
      values: INVALID_FIELDS,
    });
  });

  it("returns Russian field errors without a locale cookie", async () => {
    mockCookies({});

    const result = await submitComment(POST_ID, buildFormData(INVALID_FIELDS));

    expect(result).toStrictEqual({
      status: "invalid",
      fieldErrors: {
        name: ru.commentForm.errors.required,
        email: ru.commentForm.errors.invalidEmail,
      },
      values: INVALID_FIELDS,
    });
  });

  it("returns Russian field errors when cookies() throws", async () => {
    vi.mocked(cookies).mockRejectedValue(new Error("outside request scope"));

    const result = await submitComment(POST_ID, buildFormData(INVALID_FIELDS));

    expect(result).toStrictEqual({
      status: "invalid",
      fieldErrors: {
        name: ru.commentForm.errors.required,
        email: ru.commentForm.errors.invalidEmail,
      },
      values: INVALID_FIELDS,
    });
  });
});

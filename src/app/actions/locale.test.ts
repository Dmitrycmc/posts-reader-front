import { cookies } from "next/headers";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { setLocale } from "@/app/actions/locale";
import { LOCALE_COOKIE_NAME } from "@/lib/get-locale";

vi.mock("next/headers", () => ({ cookies: vi.fn() }));

const SECONDS_IN_YEAR = 60 * 60 * 24 * 365;

const set = vi.fn();

function buildFormData(fields: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }
  return formData;
}

describe("setLocale", () => {
  beforeEach(() => {
    set.mockReset();
    vi.mocked(cookies).mockReset();
    vi.mocked(cookies).mockResolvedValue({
      set,
    } as unknown as Awaited<ReturnType<typeof cookies>>);
  });

  it.each(["ru", "en"])(
    "sets the cookie for known locale %s",
    async (value) => {
      await setLocale(buildFormData({ locale: value }));

      expect(set).toHaveBeenCalledTimes(1);
      expect(set).toHaveBeenCalledWith(
        LOCALE_COOKIE_NAME,
        value,
        expect.objectContaining({
          path: "/",
          sameSite: "lax",
          httpOnly: true,
          maxAge: SECONDS_IN_YEAR,
        }),
      );
    },
  );

  it.each(["de", "", "EN", "__proto__"])(
    "rejects unknown value %j without setting the cookie",
    async (value) => {
      await expect(
        setLocale(buildFormData({ locale: value })),
      ).resolves.not.toThrow();

      expect(set).not.toHaveBeenCalled();
    },
  );

  it("rejects a missing field without setting the cookie", async () => {
    await expect(setLocale(new FormData())).resolves.not.toThrow();

    expect(set).not.toHaveBeenCalled();
  });
});

import { describe, expect, it } from "vitest";

import { en } from "@/messages/en";
import { DEFAULT_LOCALE, getMessages, LOCALES } from "@/messages";
import { ru } from "@/messages/ru";

const collectShape = (value: unknown, prefix = ""): string[] => {
  if (typeof value === "function") return [`${prefix}:function`];
  if (value !== null && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .flatMap((key) =>
        collectShape(
          (value as Record<string, unknown>)[key],
          `${prefix}.${key}`,
        ),
      );
  }
  return [`${prefix}:${typeof value}`];
};

describe("getMessages", () => {
  it("returns the ru dictionary for 'ru'", () => {
    expect(getMessages("ru")).toBe(ru);
  });

  it("returns the en dictionary for 'en'", () => {
    expect(getMessages("en")).toBe(en);
  });

  it.each(["de", "", "EN"])(
    "falls back to ru for unknown locale %j",
    (value) => {
      expect(getMessages(value)).toBe(ru);
    },
  );

  it("falls back to ru for a missing locale", () => {
    expect(getMessages(undefined)).toBe(ru);
  });
});

describe("locale constants", () => {
  it("LOCALES contains exactly ru and en", () => {
    expect([...LOCALES].sort()).toEqual(["en", "ru"]);
  });

  it("DEFAULT_LOCALE is ru", () => {
    expect(DEFAULT_LOCALE).toBe("ru");
  });
});

describe("dictionaries", () => {
  it("en and ru have the same keys on all levels, with matching function keys", () => {
    expect(collectShape(en)).toEqual(collectShape(ru));
  });
});

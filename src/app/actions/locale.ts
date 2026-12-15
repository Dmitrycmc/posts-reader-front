"use server";

import { cookies } from "next/headers";
import { LOCALE_COOKIE_NAME } from "@/lib/get-locale";
import { isLocale } from "@/messages";

const LOCALE_FIELD = "locale";
const LOCALE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

export async function setLocale(formData: FormData): Promise<void> {
  const value = formData.get(LOCALE_FIELD);

  if (typeof value !== "string" || !isLocale(value)) {
    return;
  }

  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE_NAME, value, {
    path: "/",
    sameSite: "lax",
    httpOnly: true,
    maxAge: LOCALE_COOKIE_MAX_AGE_SECONDS,
  });
}

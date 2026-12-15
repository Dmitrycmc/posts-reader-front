import { cookies } from "next/headers";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/messages";

export const LOCALE_COOKIE_NAME = "locale";

export const getLocale = async (): Promise<Locale> => {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE_NAME)?.value;

  return value !== undefined && isLocale(value) ? value : DEFAULT_LOCALE;
};

import { en } from "@/messages/en";
import { ru, type Messages } from "@/messages/ru";

export type { Messages };

const LOCALE_RU = "ru";
const LOCALE_EN = "en";

export const LOCALES = [LOCALE_RU, LOCALE_EN] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = LOCALE_RU;

const DICTIONARIES: Record<Locale, Messages> = {
  [LOCALE_RU]: ru,
  [LOCALE_EN]: en,
};

export const isLocale = (value: string): value is Locale =>
  Object.hasOwn(DICTIONARIES, value);

export const getMessages = (locale: string | undefined): Messages =>
  locale !== undefined && isLocale(locale)
    ? DICTIONARIES[locale]
    : DICTIONARIES[DEFAULT_LOCALE];

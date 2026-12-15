"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LOCALE, getMessages, type Messages } from "@/messages";
import type { Locale } from "@/messages";

const MessagesContext = createContext<Messages>(getMessages(DEFAULT_LOCALE));

type LocaleProviderProps = {
  locale: Locale;
  children: ReactNode;
};

export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  return (
    <MessagesContext.Provider value={getMessages(locale)}>
      {children}
    </MessagesContext.Provider>
  );
}

export const useMessages = (): Messages => useContext(MessagesContext);

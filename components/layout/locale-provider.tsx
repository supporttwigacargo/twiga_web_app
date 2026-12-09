"use client";

import { createContext, useContext } from "react";
import { defaultLocale, getDictionary, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>(defaultLocale);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

/** Website text in the visitor's language. */
export function useT() {
  return getDictionary(useLocale());
}

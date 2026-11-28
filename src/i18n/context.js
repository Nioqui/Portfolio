import { createContext, useContext } from "react";

export const LANGS = ["en", "es"];

export const LanguageContext = createContext(null);

/**
 * Current language and helpers:
 *   t(key, vars?) — interface copy from i18n/strings.js, with {placeholder} interpolation
 *   l(value)      — picks the active language from a localized `{ en, es }` content value
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

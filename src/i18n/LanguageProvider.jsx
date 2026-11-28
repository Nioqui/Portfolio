import { useEffect, useMemo, useState } from "react";
import { LANGS, LanguageContext } from "./context";
import { strings } from "./strings";

const STORAGE_KEY = "lang";

// Saved choice first, then the browser language; English otherwise.
function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    // Storage can be blocked (private mode, disabled site data): fall through.
  }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

const isLocalized = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && "en" in value;

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Not persisting is fine: the switch still works for this visit.
    }
  }, [lang]);

  const value = useMemo(() => {
    const t = (key, vars) => {
      let text = strings[lang][key] ?? strings.en[key] ?? key;
      if (typeof text === "string" && vars) {
        for (const [name, v] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, v);
      }
      return text;
    };
    const l = (v) => (isLocalized(v) ? (v[lang] ?? v.en) : v);
    const toggle = () => setLang((current) => (current === "en" ? "es" : "en"));
    return { lang, setLang, toggle, t, l };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

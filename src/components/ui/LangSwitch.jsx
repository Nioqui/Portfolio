import { Fragment } from "react";
import { LANGS, useLanguage } from "../../i18n/context";

/** EN / ES toggle: the active language is highlighted, a click switches to the other. */
export default function LangSwitch({ className = "" }) {
  const { lang, toggle, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("lang.switch")}
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text transition-colors duration-300 hover:text-primary-text ${className}`}
    >
      {LANGS.map((code, i) => (
        <Fragment key={code}>
          {i > 0 && <span aria-hidden="true">/</span>}
          <span className={code === lang ? "text-primary-text" : undefined}>{code}</span>
        </Fragment>
      ))}
    </button>
  );
}

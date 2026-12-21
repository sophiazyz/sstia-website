import { useContext } from "react";
import { LanguageContext } from "./context";
import type { Localized } from "./localized";
import { translations, type TranslationKey } from "./translations";

/**
 * Access the current language plus two helpers:
 *  - `t("some.key", { var })` for shared UI strings
 *  - `l({ en, zh })` for localized page content
 */
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }

  const { lang, setLang, toggleLang } = context;

  const t = (key: TranslationKey, vars?: Record<string, string | number>) => {
    let text = translations[lang][key] ?? translations.en[key] ?? key;

    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
    }

    return text;
  };

  const l = <T,>(value: Localized<T>): T => value[lang];

  return { lang, setLang, toggleLang, t, l };
}

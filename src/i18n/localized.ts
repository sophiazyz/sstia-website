export type Lang = "en" | "zh";

/** A piece of site content available in both supported languages. */
export interface Localized<T = string> {
  en: T;
  zh: T;
}

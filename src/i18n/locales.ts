/**
 * The locale table — the single place a language is declared.
 *
 * Deliberately free of imports: `astro.config.ts` pulls `LOCALES` and
 * `LOCALE_META` from here, and dragging the whole copy bundle (`en.ts`, `de.ts`)
 * into config evaluation would be a needless cost. Everything that varies per
 * language and is *not* prose lives in this file; the prose lives in `en.ts` and
 * its siblings.
 *
 * Adding a language: add the code to `LOCALES`, add its `LOCALE_META` entry, then
 * follow the checklist in README.md ("Adding a language").
 */
export const LOCALES = ["en", "de"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export interface LocaleMeta {
  /** `<html lang>`, `hreflang`, and what browser language tags are matched against. */
  html: string;
  /** `og:locale` — Open Graph wants language_TERRITORY, not a BCP-47 tag. */
  og: string;
  /** BCP-47 tag for `Intl` formatters. */
  intl: string;
  /**
   * Endonym: how speakers of this language name it. Shown in the language switch
   * and intentionally *not* translated per locale — a picker that says "Deutsch"
   * is readable to the German speaker looking for it, and it keeps the copy files
   * from growing an N×N matrix of language names.
   */
  name: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { html: "en", og: "en_GB", intl: "en-GB", name: "English" },
  de: { html: "de", og: "de_DE", intl: "de-DE", name: "Deutsch" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

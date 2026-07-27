import { en } from "./en";
import { de } from "./de";
import type { Strings } from "./en";

export const LOCALES = ["en", "de"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

const STRINGS: Record<Locale, Strings> = { en, de };

/** Full `lang` attribute values, for <html lang> and hreflang. */
export const HTML_LANG: Record<Locale, string> = { en: "en", de: "de" };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Derives the locale from a URL pathname. `prefixDefaultLocale` is false, so
 * English lives at the root ("/", "/privacy/") and German is prefixed ("/de/…").
 */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  return first && isLocale(first) ? first : DEFAULT_LOCALE;
}

export function t(locale: Locale): Strings {
  return STRINGS[locale];
}

/**
 * Slug translations, keyed by the English slug. Currently identity — German
 * pages reuse the English slugs (/de/privacy) so the language switcher is a
 * pure prefix swap. Fill this in to move to /de/datenschutz later; `localizePath`
 * and `alternatePath` both already route through it, so nothing else changes.
 */
const LOCALIZED_SLUGS: Record<Locale, Record<string, string>> = {
  en: {},
  de: {},
};

function translateSlug(slug: string, to: Locale): string {
  return LOCALIZED_SLUGS[to][slug] ?? slug;
}

/** Strips the locale prefix, returning the canonical (English) slug path. */
export function canonicalSlug(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && isLocale(parts[0]!)) parts.shift();
  return parts.join("/");
}

/** Builds an absolute site path for a canonical slug in a given locale. */
export function localizePath(slug: string, locale: Locale): string {
  const translated = translateSlug(slug, locale);
  const base = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  const path = translated ? `${base}/${translated}` : base || "/";
  // Astro's `build.format: "directory"` means every route is a directory index;
  // the trailing slash keeps relative asset URLs and canonical tags consistent.
  return path.endsWith("/") ? path : `${path}/`;
}

/** The same page in the other locale — powers the header language switch. */
export function alternatePath(pathname: string, to: Locale): string {
  return localizePath(canonicalSlug(pathname), to);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "de" : "en";
}

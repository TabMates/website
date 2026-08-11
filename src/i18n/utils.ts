import { en } from "./en";
import { de } from "./de";
import type { Strings } from "./en";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, isLocale } from "./locales";
import type { Locale } from "./locales";

// Re-exported so components can keep importing everything locale-related from
// this one module; `locales.ts` stays import-free for the Astro config's sake.
export { DEFAULT_LOCALE, LOCALES, LOCALE_META, isLocale };
export type { Locale, LocaleMeta } from "./locales";

const STRINGS: Record<Locale, Strings> = { en, de };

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
 *
 * `Partial` on purpose: translated slugs are opt-in, so a newly added language
 * needs no entry here. A full Record would make adding one a type error.
 */
const LOCALIZED_SLUGS: Partial<Record<Locale, Record<string, string>>> = {};

function translateSlug(slug: string, to: Locale): string {
  return LOCALIZED_SLUGS[to]?.[slug] ?? slug;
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

/** Every locale except the current one, in `LOCALES` order. Powers the switch. */
export function otherLocales(locale: Locale): Locale[] {
  return LOCALES.filter((l) => l !== locale);
}

/** One redirect candidate for the browser-language detection in Base.astro. */
export interface RedirectTarget {
  /** Locale code, as stored in `localStorage` by the language switch. */
  code: Locale;
  /** Lower-cased language tag, matched against `navigator.languages`. */
  tag: string;
  /** This same page in that locale. */
  url: string;
}

/**
 * The other locales' URLs for `pathname`, ready to be handed to the detection
 * script. Routed through `canonicalSlug` + `localizePath`, so translated slugs
 * (`LOCALIZED_SLUGS`) are picked up automatically.
 */
export function redirectTargets(
  pathname: string,
  from: Locale,
): RedirectTarget[] {
  const slug = canonicalSlug(pathname);
  return otherLocales(from).map((code) => ({
    code,
    tag: LOCALE_META[code].html.toLowerCase(),
    url: localizePath(slug, code),
  }));
}

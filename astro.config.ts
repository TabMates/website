import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { placeholderCheck } from "./src/integrations/placeholder-check";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META } from "./src/i18n/locales";

// Both lists below are derived, not written out: src/i18n/locales.ts is the only
// place a language is declared, and a config that disagreed with it would emit
// routes with no sitemap entry (or the reverse).
const localeTags = Object.fromEntries(
  LOCALES.map((locale) => [locale, LOCALE_META[locale].html]),
);

export default defineConfig({
  site: "https://tabmates.de",
  // GitHub Pages serves the artifact verbatim; `directory` format means /privacy/
  // resolves to /privacy/index.html without a server-side rewrite.
  build: { format: "directory" },
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: [...LOCALES],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: localeTags,
      },
    }),
    placeholderCheck(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

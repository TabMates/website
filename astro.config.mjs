// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { placeholderCheck } from "./src/integrations/placeholder-check";

export default defineConfig({
  site: "https://tabmates.de",
  // GitHub Pages serves the artifact verbatim; `directory` format means /privacy/
  // resolves to /privacy/index.html without a server-side rewrite.
  build: { format: "directory" },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "de"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", de: "de" },
      },
    }),
    placeholderCheck(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

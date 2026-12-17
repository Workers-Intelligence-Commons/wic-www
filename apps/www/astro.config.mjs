// @ts-check
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { defaultLocale, locales } from "./src/i18n/locales.ts";

export default defineConfig({
  site: "https://workers-intelligence-commons.org",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((l) => [l, l])),
      },
      // Pages of single versions of the founding texts are noindex; the page of each text lists them.
      filter: (page) => !page.endsWith("/404/") && !/\/\d{4}-\d{2}-\d{2}-\d+\/$/.test(page),
    }),
  ],
});

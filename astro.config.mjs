// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE and BASE_PATH are set by the GitHub Pages workflow (from
// actions/configure-pages), so the same build works at
// https://a-magdy.github.io today and at a custom domain later. Locally they default to the root.
export default defineConfig({
  site: process.env.SITE ?? "https://a-magdy.github.io",
  base: process.env.BASE_PATH || "/",
  output: "static",
  integrations: [sitemap()],
  trailingSlash: "ignore",
});

// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://darpin.io",
  output: "static",
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      // Keep sitemap URLs identical to the canonical URLs emitted by BaseLayout
      // (no trailing slash, except the site root).
      serialize(item) {
        item.url = item.url.replace(/\/$/, "").replace(/^(https?:\/\/[^/]+)$/, "$1/");
        return item;
      },
    }),
  ],
  build: {
    inlineStylesheets: "auto",
  },
});

import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://oracionesconfe.com",
  vite: { resolve: { alias: { "@": "/src" } } },
  compressHTML: true,
  build: { inlineStylesheets: "never" },
  image: { service: passthroughImageService() },
  integrations: [
    mdx(),
    sitemap(),
  ],
});

import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://oracionesconfe.com",
  vite: { resolve: { alias: { "@": "/src" } } },
  integrations: [
    mdx(),
    sitemap(),
  ],
});

import type { APIRoute } from "astro";
import { SITE } from "@/data/site";

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap-index.xml`,
    { headers: { "Content-Type": "text/plain" } }
  );

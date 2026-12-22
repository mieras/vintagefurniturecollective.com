import type { APIRoute } from "astro";
import { getSitemapEntries } from "../utils/sanity";

// Uit Sanity bij elk verzoek, dus een nieuwe company staat er zonder build in (_standards/SEO.md §4).
const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const GET: APIRoute = async ({ site }) => {
  const urls = (await getSitemapEntries()).map(
    ({ path, updatedAt }) =>
      `  <url><loc>${escape(new URL(path, site).href)}</loc><lastmod>${updatedAt}</lastmod></url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
};

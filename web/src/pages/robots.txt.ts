import type { APIRoute } from "astro";
import { getSiteSettings } from "../utils/sanity";

// Crawlers die content verzamelen om modellen te trainen. Zoek- en ophaalcrawlers (OAI-SearchBot,
// Claude-User, PerplexityBot) staan er bewust niet bij, zie _standards/SEO.md §5.
const TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
];

export const GET: APIRoute = async ({ site }) => {
  const { allowAiTraining } = await getSiteSettings();
  const lines = ["User-agent: *", "Allow: /", "Disallow: /admin", "Disallow: /api/"];
  if (allowAiTraining === false) {
    for (const bot of TRAINING_BOTS) lines.push("", `User-agent: ${bot}`, "Disallow: /");
  }
  lines.push("", `Sitemap: ${new URL("/sitemap.xml", site).href}`, "");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};

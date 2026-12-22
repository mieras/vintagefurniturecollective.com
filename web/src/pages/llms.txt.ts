import type { APIRoute } from "astro";
import { getLlmsContent } from "../utils/sanity";
import { canonicalUrl } from "../lib/seo";

// Samenvatting en index voor AI-assistenten (llmstxt.org, zie _standards/SEO.md §6).
const line = (text?: string) => (text ?? "").replace(/\s+/g, " ").trim();

export const GET: APIRoute = async ({ site }) => {
  const { settings, companies, faqs } = await getLlmsContent();

  const body = [
    `# ${line(settings.title)}`,
    "",
    `> ${line(settings.tagline)}`,
    "",
    line(settings.description),
    "",
    `Address: ${line(settings.address)}, Amsterdam`,
    "",
    "## Pages",
    "",
    `- [Home](${canonicalUrl("/", site!)})`,
    ...companies.map(
      (c) =>
        `- [${line(c.title)}](${canonicalUrl(`/company/${c.slug}`, site!)}): ${line(c.intro)}`,
    ),
    ...(faqs.length ? ["", "## Frequently asked questions"] : []),
    ...faqs.flatMap((f) => ["", `### ${line(f.question)}`, "", line(f.answer)]),
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};

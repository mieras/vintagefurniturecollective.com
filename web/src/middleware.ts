import { defineMiddleware } from "astro:middleware";
import {
  PREVIEW_COOKIE,
  isValidPreviewCookie,
  runWithVisualEditing,
} from "./utils/visual-editing";

export const onRequest = defineMiddleware(async (context, next) => {
  // Geprerenderde routes en de build: geen request-headers, geen preview.
  if (context.isPrerendered) return next();

  // De ondertekende cookie is de beveiliging: alleen /api/preview zet hem, met
  // een geldig secret uit de Studio. Sec-Fetch-Dest beperkt het tot de iframe
  // van de Presentation tool: een gewone tab toont altijd de live site.
  const hasPreviewCookie = isValidPreviewCookie(
    context.cookies.get(PREVIEW_COOKIE)?.value,
  );
  const inIframe = context.request.headers.get("sec-fetch-dest") === "iframe";
  const visualEditing = hasPreviewCookie && inIframe;
  context.locals.visualEditing = visualEditing;

  // Zo weet loadQuery() of er drafts nodig zijn, zonder dat elke component
  // dat moet doorgeven.
  const response = await runWithVisualEditing(visualEditing, next);

  const isHtml = response.headers.get("content-type")?.includes("text/html");
  const isStudio = /^\/admin(\/|$)/.test(context.url.pathname);

  if (hasPreviewCookie) {
    // Nooit cachen: de inhoud verschilt per iframe/tab.
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Cookie, Sec-Fetch-Dest");
  } else if (isHtml && !isStudio && response.status === 200) {
    // Bezoekers: 5 minuten uit de CDN, daarna op de achtergrond verversen.
    response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    response.headers.set(
      "Netlify-CDN-Cache-Control",
      "public, durable, s-maxage=300, stale-while-revalidate=86400",
    );
    // De preview-cookie krijgt een eigen versie en raakt deze cache dus nooit.
    response.headers.set("Netlify-Vary", `cookie=${PREVIEW_COOKIE}`);
  }

  return response;
});

import { AsyncLocalStorage } from "node:async_hooks";
import { createHash } from "node:crypto";

// Cookie die door /api/draft-mode/enable gezet wordt vanuit de Presentation tool.
export const PREVIEW_COOKIE = "__sanity_preview";

// Per request bijhouden of we in preview zitten, zodat de fetch-helpers in
// utils/sanity.ts geen Astro-context hoeven mee te krijgen.
const previewStorage = new AsyncLocalStorage<boolean>();

export const runWithPreview = <T>(preview: boolean, fn: () => T) =>
  previewStorage.run(preview, fn);

export const isPreview = () => previewStorage.getStore() ?? false;

// Cookiewaarde afgeleid van de read token: niet te raden zonder de token.
export function previewCookieValue() {
  const token = import.meta.env.SANITY_API_READ_TOKEN;
  if (!token) return null;
  return createHash("sha256").update(`preview:${token}`).digest("hex");
}

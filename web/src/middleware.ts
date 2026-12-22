import { defineMiddleware } from "astro:middleware";
import { PREVIEW_COOKIE, previewCookieValue, runWithPreview } from "./utils/preview";

export const onRequest = defineMiddleware((context, next) => {
  if (context.isPrerendered) return next();

  const expected = previewCookieValue();
  const preview =
    !!expected && context.cookies.get(PREVIEW_COOKIE)?.value === expected;

  context.locals.preview = preview;
  return runWithPreview(preview, next);
});

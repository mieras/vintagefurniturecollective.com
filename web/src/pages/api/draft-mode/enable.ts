import type { APIRoute } from "astro";
import { sanityClient } from "sanity:client";
import { validatePreviewUrl } from "@sanity/preview-url-secret";
import { PREVIEW_COOKIE, previewCookieValue } from "../../../utils/preview";

export const prerender = false;

export const GET: APIRoute = async ({ request, cookies, redirect }) => {
  const token = import.meta.env.SANITY_API_READ_TOKEN;
  const value = previewCookieValue();
  if (!token || !value) {
    return new Response("SANITY_API_READ_TOKEN ontbreekt", { status: 500 });
  }

  // Controleert het eenmalige secret dat de Studio meestuurt
  const { isValid, redirectTo = "/" } = await validatePreviewUrl(
    sanityClient.withConfig({ token, useCdn: false }),
    request.url,
  );
  if (!isValid) return new Response("Invalid secret", { status: 401 });

  // SameSite=None + Secure: de site draait in een iframe op het Studio-domein
  cookies.set(PREVIEW_COOKIE, value, {
    path: "/",
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });

  return redirect(redirectTo, 307);
};

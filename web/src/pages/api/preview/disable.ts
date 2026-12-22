import type { APIRoute } from "astro";
import { PREVIEW_COOKIE } from "../../../utils/visual-editing";

export const GET: APIRoute = async ({ cookies, redirect }) => {
  // Zelfde kenmerken als bij het zetten, anders wist de browser hem niet.
  cookies.delete(PREVIEW_COOKIE, {
    path: "/",
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: import.meta.env.PROD ? "none" : "lax",
    partitioned: import.meta.env.PROD,
  });
  return redirect("/", 307);
};

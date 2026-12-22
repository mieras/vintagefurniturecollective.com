import type { APIRoute } from "astro";
import { PREVIEW_COOKIE } from "../../../utils/preview";

export const prerender = false;

export const GET: APIRoute = ({ cookies, redirect }) => {
  cookies.delete(PREVIEW_COOKIE, { path: "/", secure: true, sameSite: "none" });
  return redirect("/", 307);
};

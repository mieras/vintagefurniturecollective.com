import type { APIRoute } from "astro";

// De Studio staat los van de site; /admin is een kort adres ernaartoe.
export const GET: APIRoute = ({ redirect }) =>
  redirect("https://vfc.sanity.studio", 302);

// Statistiek volgens Site Settings → Analytics (_standards/CONSENT.md §2), gelijk met Narwal.
import type { SiteSettings } from "../utils/sanity";

/** GA4 meet-ID. Ook gebruikt door de validatie in de Studio. */
export const GA_ID = /^G-[A-Z0-9]{4,}$/;
/** Google Ads-ID, optioneel naast Google Analytics. */
export const ADS_ID = /^AW-\d{6,}$/;
/** Domein zonder https:// en zonder pad. */
export const DOMAIN = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;

export interface Analytics {
  /** Alleen bij Google Analytics: zet de cookiebanner aan. */
  googleId?: string;
  /** Alleen samen met googleId: eigen categorie Advertising in de banner. */
  googleAdsId?: string;
  /** Cookieloze dienst: script direct in de <head>, geen toestemming nodig. */
  cookieless?: { src: string; attrs: Record<string, string> };
}

/** Leeg bij "None", of zolang het ID ontbreekt of niet klopt. Verwacht waarden zonder stega-tekens. */
export function getAnalytics(settings: SiteSettings["analytics"], siteHost: string): Analytics {
  if (settings?.dienst === "google") {
    const { googleId, googleAdsId } = settings;
    if (!googleId || !GA_ID.test(googleId)) return {};
    return googleAdsId && ADS_ID.test(googleAdsId) ? { googleId, googleAdsId } : { googleId };
  }
  if (settings?.dienst === "umami" && settings.umamiId) {
    return {
      cookieless: {
        src: settings.umamiScript || "https://cloud.umami.is/script.js",
        // Telt alleen op het echte domein: staging en previews laden het script, maar sturen niets
        attrs: {
          "data-website-id": settings.umamiId,
          "data-domains": `${siteHost},www.${siteHost}`,
        },
      },
    };
  }
  if (settings?.dienst === "plausible" && settings.plausibleDomein) {
    return {
      cookieless: {
        src: settings.plausibleScript || "https://plausible.io/js/script.js",
        attrs: { "data-domain": settings.plausibleDomein },
      },
    };
  }
  return {};
}

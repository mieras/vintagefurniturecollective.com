// Titel, beschrijving, canonical en JSON-LD per pagina (zie _standards/SEO.md).
import type { SiteSettings } from "../utils/sanity";

/** Homepage (geen titel): de vaste titel uit de site-instellingen. Andere pagina's volgen het titelpatroon. */
export function pageTitle(settings: SiteSettings, title?: string, seoTitle?: string): string {
  if (!title) return seoTitle || settings.defaultPageTitle || settings.title;
  return settings.titleTemplate.replace("%s", () => seoTitle || title);
}

/** Eén regel tekst van hooguit 160 tekens, afgebroken op een heel woord. */
export function metaDescription(text: string | undefined, fallback: string): string {
  const clean = (text || fallback || "").replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  const cut = clean.slice(0, 159);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:–-]+$/, "")}…`;
}

/** Eén vaste URL per pagina, met slash aan het eind zoals in de sitemap. */
export function canonicalUrl(pathname: string, site: URL): string {
  return new URL(pathname.endsWith("/") ? pathname : `${pathname}/`, site).href;
}

/** Het bedrijf, uit General → Organisation. Lege velden vallen weg (JSON.stringify slaat undefined over). */
export function businessJsonLd(settings: SiteSettings, site: URL, image?: string) {
  const o = settings.organisation;
  const phone = o.phone?.replace(/[\s()-]/g, "").replace(/^0(?=[1-9])/, "+31");
  return {
    "@context": "https://schema.org",
    "@type": o.businessType,
    "@id": new URL("/#entity", site).href,
    name: settings.title,
    description: settings.description || undefined,
    url: site.href,
    image,
    telephone: phone || undefined,
    email: o.email || undefined,
    hasMap: o.mapUrl || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: o.street || undefined,
      postalCode: o.postalCode || undefined,
      addressLocality: o.city || undefined,
      addressRegion: o.region || undefined,
      addressCountry: o.country || undefined,
    },
    geo:
      o.latitude && o.longitude
        ? { "@type": "GeoCoordinates", latitude: o.latitude, longitude: o.longitude }
        : undefined,
    identifier: o.kvk ? { "@type": "PropertyValue", name: "KvK", value: o.kvk } : undefined,
    vatID: o.vat || undefined,
    sameAs: o.profiles?.length ? o.profiles : undefined,
  };
}

export function websiteJsonLd(settings: SiteSettings, site: URL) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": new URL("/#website", site).href,
    url: site.href,
    name: settings.title,
    inLanguage: "en",
    publisher: { "@id": new URL("/#entity", site).href },
  };
}

// Titel, beschrijving en canonical per pagina (zie _standards/SEO.md).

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

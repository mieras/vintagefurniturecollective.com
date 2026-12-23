import { sanityClient } from "sanity:client";
import type { PortableTextBlock } from "@portabletext/types";
import type { Image, ImageAsset, Slug } from "@sanity/types";
import groq from "groq";
import type { QueryParams } from "@sanity/client";
import { isVisualEditing } from "./visual-editing";

// Haalt drafts + stega-gecodeerde strings op in de Presentation tool,
// anders alleen gepubliceerde content.
async function loadQuery<T = any>(query: string, params: QueryParams = {}): Promise<T> {
  if (!isVisualEditing()) {
    return sanityClient.fetch<T>(query, params, { perspective: "published" });
  }

  return sanityClient.fetch<T>(query, params, {
    perspective: "drafts",
    token: import.meta.env.SANITY_API_READ_TOKEN,
    useCdn: false,
    stega: {
      enabled: true,
      // E-mailadressen niet coderen, anders breken mailto:-links
      filter: (props) =>
        !/^\S+@\S+\.\S+$/.test(props.value) && props.filterDefault(props),
    },
    resultSourceMap: "withKeyArraySelector",
  });
}

// Site-instellingen: nieuwe velden eerst, met de oude als terugval zolang die data nog bestaat.
export interface SiteSettings {
  title: string;
  tagline?: string;
  description?: string;
  favicon?: Image;
  organisation: {
    businessType: string;
    street?: string;
    postalCode?: string;
    city?: string;
    region?: string;
    country?: string;
    mapUrl?: string;
    latitude?: string;
    longitude?: string;
    phone?: string;
    email?: string;
    kvk?: string;
    vat?: string;
    profiles?: string[];
  };
  footer: { text?: string; note?: string };
  defaultPageTitle?: string;
  titleTemplate: string;
  defaultPageDescription?: string;
  shareImage?: Image;
  noindex?: boolean;
  /** De Umami-deellink is alleen voor de Studio */
  analytics?: {
    dienst?: string;
    umamiId?: string;
    umamiScript?: string;
    plausibleDomein?: string;
    plausibleScript?: string;
    googleId?: string;
    googleAdsId?: string;
  };
  llmsIntro?: string;
  allowAiTraining?: boolean;
}

/** SEO-velden van een pagina of company */
export interface Seo {
  title?: string;
  description?: string;
  image?: Image;
  noindex?: boolean;
}

const SITE_SETTINGS_QUERY = groq`*[_id == "siteSettings"][0]{
  title, tagline, description, favicon,
  "organisation": {
    "businessType": coalesce(organisation.businessType, schemaMarkup[0].type, "LocalBusiness"),
    "street": coalesce(organisation.street, address),
    "postalCode": coalesce(organisation.postalCode, schemaMarkup[0].address.postalCode),
    "city": coalesce(organisation.city, schemaMarkup[0].address.addressLocality),
    "region": coalesce(organisation.region, schemaMarkup[0].address.addressRegion),
    "country": coalesce(organisation.country, schemaMarkup[0].address.addressCountry),
    "mapUrl": coalesce(organisation.mapUrl, schemaMarkup[0].hasMap),
    "latitude": coalesce(organisation.latitude, schemaMarkup[0].geo.latitude),
    "longitude": coalesce(organisation.longitude, schemaMarkup[0].geo.longitude),
    "phone": coalesce(organisation.phone, schemaMarkup[0].telephone),
    "email": organisation.email,
    "kvk": organisation.kvk,
    "vat": organisation.vat,
    "profiles": organisation.profiles
  },
  "footer": {
    "text": coalesce(footer.text, description),
    // Vaste tekst tot de migratie is gedraaid (die vult analytics.dienst). Daarna mag de redactie hem leegmaken.
    "note": select(defined(analytics.dienst) => footer.note, "Visits are by appointment only.")
  },
  defaultPageTitle,
  "titleTemplate": coalesce(titleTemplate, "%s • " + title),
  defaultPageDescription, shareImage, noindex, llmsIntro, allowAiTraining,
  analytics{dienst, umamiId, umamiScript, plausibleDomein, plausibleScript, googleId, googleAdsId}
}`;

export async function getSiteSettings(): Promise<SiteSettings> {
  const settings = await loadQuery<SiteSettings | null>(SITE_SETTINGS_QUERY);
  if (!settings) throw new Error("Site Settings ontbreekt in Sanity.");
  return settings;
}

// Content voor /llms.txt, als platte tekst
export async function getLlmsContent(): Promise<{
  companies: { title: string; slug: string; intro?: string }[];
  pages: { title: string; slug: string; description?: string }[];
  faqs: { question: string; answer?: string }[];
}> {
  return await loadQuery(groq`{
    "companies": *[_type == "person" && defined(slug.current) && seo.noindex != true] | order(_createdAt desc){
      title, "slug": slug.current, "intro": coalesce(seo.description, pt::text(intro))
    },
    "pages": *[_type == "page" && pageType != "homepage" && defined(slug.current) && seo.noindex != true] | order(title asc){
      title, "slug": slug.current, "description": seo.description
    },
    "faqs": *[_type == "faq"] | order(orderRank){question, "answer": pt::text(answer)}
  }`);
}

// Paden voor /sitemap.xml. Nieuwe route met eigen URL: hier toevoegen, en in resolve.ts en llms.txt.ts.
export async function getSitemapEntries(): Promise<{ path: string; updatedAt: string }[]> {
  return await loadQuery(groq`[
    ...*[_type == "page" && pageType == "homepage" && seo.noindex != true][0...1]{"path": "/", "updatedAt": _updatedAt},
    ...*[_type == "person" && defined(slug.current) && seo.noindex != true] | order(_createdAt desc){
      "path": "/company/" + slug.current + "/", "updatedAt": _updatedAt
    },
    ...*[_type == "page" && pageType != "homepage" && defined(slug.current) && seo.noindex != true] | order(title asc){
      "path": "/" + slug.current + "/", "updatedAt": _updatedAt
    }
  ]`);
}

// Homepage interface
export interface Homepage {
  _type: "page";
  _id: string;
  _createdAt: string;
  title: string;
  seo?: Seo;
  hero: {
    intro: PortableTextBlock[];
    media: {
      image?: ImageAsset;
      video?: string;
    };
  };
}

// Fetch the homepage
export async function getHomepage(): Promise<Homepage> {
  return await loadQuery(
    groq`*[_type == "page" && pageType == "homepage"][0]{
      ...,
      content[]{
        ...,
        markDefs[]{
          ...,
          _type == "link" => {
            ...,
            internalLink->{_type, slug}
          }
        }
      }
    }`
  );
}

// Fetch all ticker items
export async function getTickerItems(): Promise<TickerItem[]> {
  return await loadQuery(
    groq`*[_type == "tickerItem"]{
      icon,
      text
    }`
  );
}

// TickerItem interface
export interface TickerItem {
  icon: string;
  text: string;
}

// Page interface
export interface Page {
  _type: "page";
  _id: string;
  _createdAt: string;
  title: string;
  slug: Slug;
  hero?: { media?: { image?: Image & { alt?: string } } };
  richContent?: PortableTextBlock[];
  seo?: Seo;
}

// Fetch a single page by slug
export async function getPage(slug: string): Promise<Page> {
  return await loadQuery(
    groq`*[_type == "page" && pageType != "homepage" && slug.current == $slug][0]`,
    { slug }
  );
}

// Pagina's voor de links in de header. Verborgen voor zoekmachines = ook niet in de header.
export async function getPages(): Promise<{ title: string; slug: string }[]> {
  return await loadQuery(
    groq`*[_type == "page" && pageType != "homepage" && defined(slug.current) && seo.noindex != true] | order(title asc){
      title, "slug": slug.current
    }`
  );
}


// Company interface
export interface Company {
  _type: "person";
  _createdAt: string;
  title: string;
  slug: Slug;
  image?: ImageAsset;
  name: string;
  intro: PortableTextBlock[];
  info: PortableTextBlock[];
  instagram?: string;
  mail?: string;
  seo?: Seo;
}





// Fetch all companies
export async function getCompanies(): Promise<Company[]> {
  return await loadQuery(
    groq`*[_type == "person" && defined(slug.current)] | order(_createdAt desc)`
  );
}

// Fetch a single person by slug
export async function getCompany(slug: string): Promise<Company> {
  return await loadQuery(
    groq`*[_type == "person" && slug.current == $slug][0]`,
    { slug }
  );
}


// FAQ interface
export interface FAQ {
  _type: "faq";
  question: string;
  answer: PortableTextBlock[];
  category?: string;
}

// Fetch all FAQs
export async function getFAQs(): Promise<FAQ[]> {
  return await loadQuery(
    groq`*[_type == "faq"] | order(orderRank)`
    
  );
}

// Fetch a single FAQ by ID
export async function getFAQ(id: string): Promise<FAQ> {
  return await loadQuery(
    groq`*[_type == "faq" && _id == $id][0]`,
    { id }
  );
}
// Brand interface
export interface Brand {
  _type: "brands";
  name: string;
  description: string;
  isVisible: boolean;
  logo?: ImageAsset;
}

// Fetch all visible brands
export async function getBrands(): Promise<Brand[]> {
  return await loadQuery(
    groq`*[_type == "brands" && isVisible == true] | order(name asc)`
  );
}

// Fetch a single visible brand by ID
export async function getBrand(id: string): Promise<Brand> {
  return await loadQuery(
    groq`*[_type == "brands" && _id == $id && isVisible == true][0]`,
    { id }
  );
}

// Event interface
export interface Event {
  _type: "event";
  name: string;
  dateStart: string;
  dateEnd: string;
  description?: PortableTextBlock[];
  address?: string;
  routeLink?: string;
  cta?: {
    label: string;
    link: string;
  };
}

// Fetch all current and upcoming events
export async function getEvents(): Promise<Event[]> {
  return await loadQuery(
    groq`*[_type == "event" && dateStart >= now()] | order(dateStart asc)`
  );
}


// Post interface
export interface Post {
  _type: "post";
  _createdAt: string;
  title?: string;
  slug: Slug;
  excerpt?: string;
  mainImage?: ImageAsset;
  body: PortableTextBlock[];
}

// Fetch all posts
export async function getPosts(): Promise<Post[]> {
  return await loadQuery(
    groq`*[_type == "post" && defined(slug.current)] | order(_createdAt desc)`
  );
}

// Fetch a single post by slug
export async function getPost(slug: string): Promise<Post> {
  return await loadQuery(
    groq`*[_type == "post" && slug.current == $slug][0]`,
    { slug }
  );
}

import { sanityClient } from "sanity:client";
import type { PortableTextBlock } from "@portabletext/types";
import type { ImageAsset, Slug } from "@sanity/types";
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

// SiteSettings interface
export interface SiteSettings {
  title: string;
  tagline: string;
  description: string;
  websiteUrl: string;
  favicon: string;
  language: string;
  timezone: string;
  metaTags: Array<{ name: string; content: string }>;
  googleAnalytics: string;
  googleTagManager: string;
  facebookPixel: string;
  shareImage: string;
  defaultPageTitle: string;
  defaultPageDescription: string;
  schemaMarkup: Array<{
    geo: {}; type: string; name: string; url: string; jobTitle: string; address: { streetAddress: string; addressLocality: string; postalCode: string; addressCountry: string } 
}>;
  socialAccounts: Array<{ name: string; url: string }>;
  phone: string;
  email: string;
  kvk: string;
  btw: string;
  address: string;
  termsAndConditions: string;
  privacyPolicy: string;
}

// Fetch siteSettings
export async function getSiteSettings(): Promise<SiteSettings> {
  const query = `*[_type == "siteSettings"][0]`;
  const siteSettings = await loadQuery(query);
  return siteSettings;
}


// Content voor /llms.txt, als platte tekst
export async function getLlmsContent(): Promise<{
  settings: Pick<SiteSettings, "title" | "tagline" | "description" | "address">;
  companies: { title: string; slug: string; intro?: string }[];
  faqs: { question: string; answer?: string }[];
}> {
  return await loadQuery(groq`{
    "settings": *[_type == "siteSettings"][0]{title, tagline, description, address},
    "companies": *[_type == "person" && defined(slug.current)] | order(_createdAt desc){
      title, "slug": slug.current, "intro": pt::text(intro)
    },
    "faqs": *[_type == "faq"] | order(orderRank){question, "answer": pt::text(answer)}
  }`);
}

// Homepage interface
export interface Homepage {
  _type: "page";
  _id: string;
  _createdAt: string;
  title: string;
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
  richContent: PortableTextBlock[];
}

// Fetch a single page by slug
export async function getPage(slug: string): Promise<Page> {
  return await loadQuery(
    groq`*[_type == "page" && pageType != "homepage" && slug.current == $slug][0]`,
    { slug }
  );
}

// Fetch all pages that are not of type "homepage"
export async function getPages(): Promise<Page[]> {
  return await loadQuery(
    groq`*[_type == "page" && pageType != "homepage"]`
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

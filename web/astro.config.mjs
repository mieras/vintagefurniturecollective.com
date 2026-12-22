import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import sanity from "@sanity/astro";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import netlify from '@astrojs/netlify';
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { createClient } from "@sanity/client";


const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, PUBLIC_SANITY_STUDIO_URL } = loadEnv(
  process.env.NODE_ENV,
  process.cwd(),
  "",
);

console.log("Sanity Project ID:", PUBLIC_SANITY_PROJECT_ID);
console.log("Sanity Dataset:", PUBLIC_SANITY_DATASET);

const site = "https://vintagefurniturecollective.com/";

// Pagina's en companies worden server-side gerenderd (nodig voor de Visual Editor),
// dus de sitemap-integratie ziet ze niet vanzelf.
const sitemapPaths = await createClient({
  projectId: PUBLIC_SANITY_PROJECT_ID,
  dataset: PUBLIC_SANITY_DATASET,
  apiVersion: "2023-07-24",
  useCdn: false,
  perspective: "published",
}).fetch(`[
  ...*[_type == "page" && pageType != "homepage" && defined(slug.current)]{"p": slug.current + "/"}.p,
  ...*[_type == "person" && defined(slug.current)]{"p": "company/" + slug.current + "/"}.p
]`);

export default defineConfig({
  site,
  output: 'server', // Zet Astro om naar SSR
  adapter: netlify(), // Gebruik de Netlify adapter
  // Astro 7 haalt standaard ('jsx') spaties tussen inline-elementen weg; zo blijven ze staan.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    // Browsers die we ondersteunen; zonder dit laat Vite 8 oudere vendor-prefixes weg.
    build: {
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
  useCdn: false,
  image: {
      domains: ['cdn.sanity.io'],
    },
  integrations: [sanity({
    projectId: PUBLIC_SANITY_PROJECT_ID,
    dataset: PUBLIC_SANITY_DATASET,
    useCdn: false, // See note on using the CDN
    apiVersion: "2023-07-24", // insert the current date to access the latest version of the API
    // Stega staat uit; utils/sanity.ts zet het per request aan in de Presentation tool
    stega: {
      studioUrl: PUBLIC_SANITY_STUDIO_URL || "https://vfc.sanity.studio",
    },
    // studioBasePath: "/admin"
    
  }), react(), icon(), sitemap({ customPages: sitemapPaths.map((path) => new URL(path, site).href) })],
  
  
});

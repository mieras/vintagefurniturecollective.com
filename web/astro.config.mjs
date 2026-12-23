import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import sanity from "@sanity/astro";
import react from "@astrojs/react";
import netlify from '@astrojs/netlify';
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";


const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET } = loadEnv(
  process.env.NODE_ENV,
  process.cwd(),
  "",
);

console.log("Sanity Project ID:", PUBLIC_SANITY_PROJECT_ID);
console.log("Sanity Dataset:", PUBLIC_SANITY_DATASET);

const site = "https://vintagefurniturecollective.com/";

export default defineConfig({
  site,
  output: 'server', // Zet Astro om naar SSR
  adapter: netlify(), // Gebruik de Netlify adapter
  // Adressen van de oude sitemap (t/m december 2026)
  redirects: {
    "/sitemap-index.xml": "/sitemap.xml",
    "/sitemap-0.xml": "/sitemap.xml",
  },
  // Astro 7 haalt standaard ('jsx') spaties tussen inline-elementen weg; zo blijven ze staan.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    // Browsers die we ondersteunen; zonder dit laat Vite 8 oudere vendor-prefixes weg.
    build: {
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
    ssr: {
      noExternal: ["sanity-plugin-link-field", "styled-components"],
    },
    // Dev: alles wat de Studio (/admin) en de site laden vooraf bundelen. Anders ontdekt Vite ze pas
    // onderweg en wordt de Studio wit ("504 Outdated Optimize Dep"). Nieuw icoon of nieuwe plugin: hier bij.
    optimizeDeps: {
      include: [
        "sanity",
        "sanity/structure",
        "sanity/presentation",
        "@sanity/orderable-document-list",
        "sanity-plugin-link-field",
        "@sanity/icons/Asterisk",
        "@sanity/icons/Calendar",
        "@sanity/icons/Cog",
        "@sanity/icons/Document",
        "@sanity/icons/HelpCircle",
        "@sanity/icons/Search",
        "marked",
        "@sanity/icons/Tag",
        "@sanity/icons/User",
        "@sanity/visual-editing/react",
        "styled-components",
        "react",
        "react-dom",
        "react-dom/client",
        "react-is",
        "react-compiler-runtime",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "add-to-calendar-button-react",
        "gsap",
        "gsap/ScrollTrigger",
        "lenis",
        "swiper",
        "swiper/modules",
      ],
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
    stega: { studioUrl: "/admin" },
    studioBasePath: "/admin",
  }), react(), icon()],
  
  
});

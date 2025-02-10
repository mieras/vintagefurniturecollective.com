import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import sanity from "@sanity/astro";
import react from "@astrojs/react";
import netlify from '@astrojs/netlify';
import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";



const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET } = loadEnv(
  process.env.NODE_ENV,
  process.cwd(),
  "",
);

console.log("Sanity Project ID:", PUBLIC_SANITY_PROJECT_ID);
console.log("Sanity Dataset:", PUBLIC_SANITY_DATASET);

export default defineConfig({
  output: 'server', // Zet Astro om naar SSR
  adapter: netlify(), // Gebruik de Netlify adapternpm
  useCdn: false,
  image: {
      domains: ['cdn.sanity.io'],
    },
  integrations: [
    sanity({
      projectId: PUBLIC_SANITY_PROJECT_ID,
      dataset: PUBLIC_SANITY_DATASET,
      useCdn: false, // See note on using the CDN
      apiVersion: "2023-07-24", // insert the current date to access the latest version of the API
      studioBasePath: "/studio",
      stega: {
        studioUrl: "/studio",
      },
    }),  react(), tailwind(), icon(),
  ],
  
  
});
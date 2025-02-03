import { defineConfig } from "astro/config";
import sanity from "@sanity/astro";
import react from "@astrojs/react";
import { loadEnv } from "vite";
import netlify from '@astrojs/netlify';
import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";


const {
  PUBLIC_SANITY_PROJECT_ID,
  PUBLIC_SANITY_DATASET,
  // PUBLIC_SANITY_USE_CDN,
  
} = loadEnv(import.meta.env.MODE, process.cwd(), "");


export default defineConfig({
  
  integrations: [
    sanity({
    projectId: PUBLIC_SANITY_PROJECT_ID,
    dataset: PUBLIC_SANITY_DATASET,
      apiVersion: "2023-02-08",
      useCdn: true,
    }), react(), tailwind(), icon()],
    adapter: netlify(),
    output: 'server',
    studioBasePath: "/admin",
      stega: {
        studioUrl: "/admin",
      },
});
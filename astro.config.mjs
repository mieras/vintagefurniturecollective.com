import { defineConfig } from "astro/config";
import sanity from "@sanity/astro";
import react from "@astrojs/react";
import { loadEnv } from "vite";
import netlify from '@astrojs/netlify';
import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";

// Laad omgevingsvariabelen
const env = loadEnv(import.meta.env.MODE, process.cwd(), "");

const {
  PUBLIC_SANITY_PROJECT_ID,
  PUBLIC_SANITY_DATASET,
  PUBLIC_SANITY_USE_CDN,
  PUBLIC_SANITY_VISUAL_EDITING_ENABLED
} = env;

export default defineConfig({
  integrations: [sanity({
    projectId: PUBLIC_SANITY_PROJECT_ID,
    dataset: PUBLIC_SANITY_DATASET,
    apiVersion: "2023-05-31",
    studioBasePath: "/admin",
    stega: {
      studioUrl: "/admin"
    },
    useCdn: PUBLIC_SANITY_USE_CDN === "true",
  }), react(), tailwind(), icon()],
  output: 'server',
  adapter: netlify({
    imageCDN: true,
  }),
  image: {
    domains: ['sanity.io'],
    remotePatterns: [{
      protocol: 'https',
      hostname: '**.sanity.io',
    }],
  },
});

// const visualEditingEnabled = PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true';
// const perspective = visualEditingEnabled ? 'previewDrafts' : 'published';
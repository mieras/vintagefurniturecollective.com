import { defineConfig } from "astro/config";
import { sanityIntegration } from '@sanity/astro';
import react from "@astrojs/react";
import { loadEnv } from "vite";
import netlify from '@astrojs/netlify';
import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";

// Laad omgevingsvariabelen
const {
  PUBLIC_SANITY_PROJECT_ID,
  PUBLIC_SANITY_DATASET,
  
  
} = loadEnv(import.meta.env.MODE, process.cwd(), "");

export default defineConfig({
  integrations: [sanityIntegration({
    projectId: PUBLIC_SANITY_PROJECT_ID,
    dataset: PUBLIC_SANITY_DATASET,
    apiVersion: "2023-05-31",
    
    useCdn: "false",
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
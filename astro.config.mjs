import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import netlify from '@astrojs/netlify';
import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";

export default defineConfig({
  integrations: [react(), tailwind(), icon()],
  output: 'server',
  adapter: netlify({
    imageCDN: false,
  }),
  
});

// const visualEditingEnabled = PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true';
// const perspective = visualEditingEnabled ? 'previewDrafts' : 'published';
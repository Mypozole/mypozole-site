// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Used for canonical URLs, social preview links, and the sitemap.
  site: 'https://mypozole.com',
  integrations: [
    sitemap({
      // The QR-code landing page is for scanning at the stand, not for search results.
      filter: (page) => !page.includes('/link'),
    }),
  ],
});

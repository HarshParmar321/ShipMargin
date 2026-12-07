// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SEO recovery (Dec 2026): Spanish and Portuguese pages are noindexed until rebuilt, so keep them
// out of the sitemap. Remove this filter together with LOCALES_INDEXABLE in src/layouts/BaseLayout.astro.
const NOINDEXED_PREFIXES = ['/es/', '/pt-br/'];

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://shippingmath.com',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !NOINDEXED_PREFIXES.some((prefix) => new URL(page).pathname.startsWith(prefix)),
    }),
  ],
});

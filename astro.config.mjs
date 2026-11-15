import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { pricing } from './src/site.config';

// Served from https://wardlume.github.io (GitHub Pages, org site).
// For a custom domain later: change `site`, add public/CNAME.
export default defineConfig({
  site: 'https://wardlume.github.io',
  trailingSlash: 'never',
  // download.html is served at /download on GitHub Pages: no trailing-slash redirects.
  build: { format: 'file' },
  devToolbar: { enabled: false },
  redirects: { '/contact': '/support#contact' },
  // The refund policy only matters once the site sells licenses (pricing.mode).
  integrations: [sitemap({ filter: (page) => pricing.mode === 'paid' || !page.endsWith('/refunds') })],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from https://wardlume.shipronin.com (GitHub Pages, org site; wardlume.github.io redirects here).
export default defineConfig({
  site: 'https://wardlume.shipronin.com',
  trailingSlash: 'never',
  // download.html is served at /download on GitHub Pages: no trailing-slash redirects.
  build: { format: 'file' },
  devToolbar: { enabled: false },
  redirects: { '/contact': '/support#contact' },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});

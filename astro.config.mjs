import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment-flexible Astro configuration for GitHub Pages.
 *
 * - Custom domain (default): https://fibroscaninmohali.in  (BASE_PATH="/")
 * - Repository subpath:      SITE_URL="https://user.github.io" BASE_PATH="/repo-name/"
 *
 * Both SITE_URL and BASE_PATH are automatically populated by .github/workflows/deploy.yml.
 */
const rawSite = process.env.SITE_URL || 'https://fibroscaninmohali.in';
const rawBase = process.env.BASE_PATH || '/';
const normalizedBase = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
const finalBase = normalizedBase.endsWith('/') ? normalizedBase : `${normalizedBase}/`;

export default defineConfig({
  site: rawSite,
  base: finalBase === '//' ? '/' : finalBase,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  vite: {
    ssr: {
      noExternal: ['framer-motion', 'gsap'],
    },
  },
});

// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.neweastinteriors.com',
  // The Photos page was renamed to Portfolio; keep old links working.
  redirects: {
    '/photos': '/portfolio',
    '/photos/[slug]': '/portfolio/[slug]',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

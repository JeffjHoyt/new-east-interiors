// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jeffjhoyt.github.io',
  base: '/new-east-interiors',
  vite: {
    plugins: [tailwindcss()],
  },
});

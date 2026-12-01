import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// Tailwind v4 is wired through its official Vite plugin (the current Astro integration).
// Static output for marketing pages; Node standalone adapter powers /api/* server routes.
// https://astro.build/config
export default defineConfig({
  site: 'https://klaudsense.co.id',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  vite: {
    plugins: [tailwindcss()],
  },
});

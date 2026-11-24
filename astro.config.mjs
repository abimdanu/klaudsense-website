import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Tailwind v4 is wired through its official Vite plugin (the current Astro integration).
// Static output for Cloudflare Pages / Netlify. Domain klaudsense.co.id.
// https://astro.build/config
export default defineConfig({
  site: 'https://klaudsense.co.id',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});

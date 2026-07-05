// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// Configuración principal de Astro
export default defineConfig({
  vite: {
    // Activa Tailwind CSS
    plugins: [tailwindcss()],
  },

  adapter: vercel(),
});
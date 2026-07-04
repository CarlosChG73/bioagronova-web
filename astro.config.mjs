// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Configuración principal de Astro
export default defineConfig({
  vite: {
    // Activa Tailwind CSS
    plugins: [tailwindcss()],
  },
});
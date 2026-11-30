import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// base نسبي عشان الموقع يشتغل على GitHub Pages تحت أي مسار فرعي
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
});

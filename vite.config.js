import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use relative base so it works smoothly on GitHub Pages, Netlify, or Vercel
  base: './',
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` makes the hosted build: index.html + products.html plus cacheable JS/CSS files.
// `npm run build:single` makes one self-contained index.html for offline previews (home page only).
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'single' ? {} : {
    rollupOptions: {
      input: {
        main: 'index.html',
        products: 'products.html',
      },
    },
  },
  server: {
    port: 3000,
    host: true,
    open: true
  },
  preview: {
    port: 3000,
    host: true,
    open: true
  }
}));

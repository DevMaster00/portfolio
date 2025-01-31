import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/portfolio', // For GitHub Pages
  plugins: [
    react({
      include: '**/*.{jsx,tsx}', // React Fast Refresh during dev
    }),
  ],
  server: {
    host: true, // For accessibility
    port: 5173, // Custom port (optional)
  },
  build: {
    sourcemap: true, // Enable sourcemaps for production
  },
});

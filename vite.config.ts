import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/portfolio',  // Set the base path for GitHub Pages
  plugins: [react({
    // Add React refresh for development
    include: '**/*.{jsx,tsx}',
  })],
  server: {
    // Ensure proper host configuration
    host: true,
    port: 5173
  },
  // Properly configure React build
  build: {
    sourcemap: true,
    rollupOptions: {
      input: {
        main: './index.html'
      }
    }
  }
});
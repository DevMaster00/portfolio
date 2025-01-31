import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/portfolio/', // Adjust to your GitHub Pages path or custom domain path
  plugins: [
    react({
      include: '**/*.{jsx,tsx}', // React Fast Refresh during development for .jsx and .tsx files
    }),
  ],
  server: {
    host: true,  // Makes the development server accessible over the local network (optional)
    port: 5173,  // Custom port for development server (optional)
  },
  build: {
    sourcemap: true, // Enable sourcemaps for production builds (optional)
    outDir: 'dist',  // Customize output directory if necessary
  },
  resolve: {
    alias: {
      '@': '/src', // Alias for easier import management (optional)
    },
  },
});

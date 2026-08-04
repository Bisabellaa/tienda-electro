import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      // Cualquier request a /api se redirige al backend Node/Express
      '/api': 'http://localhost:3000',
      '/images': 'http://localhost:3000'
    }
  }
});
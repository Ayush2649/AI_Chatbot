import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Any request starting with /api will be forwarded to your backend
      '/api': {
        target: 'http://localhost:3001', // IMPORTANT: Change this if your backend is on a different port
        changeOrigin: true,
      },
    }
  },
  base: "/AI_Chatbot"
});
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/recharts')) return 'charts';
          if (id.includes('node_modules/firebase')) return 'firebase';
          if (id.includes('node_modules/@google/generative-ai')) return 'gemini';
          if (id.includes('node_modules/react-router')) return 'router';
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
});

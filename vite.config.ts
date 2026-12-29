import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  base: './',
  build: {
    outDir: mode === 'todo' ? 'vite-build-todo' : 'vite-build',
    rollupOptions: {
      input: mode === 'todo' ? 'todo.html' : 'index.html',
      output: {
        entryFileNames: 'assets/index.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
  plugins: [react()],
}));

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the root of https://sergrigoryan03.github.io, so the default base '/' applies.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});

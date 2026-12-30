import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Privacy-friendly visit statistics (no cookies). Create a free site at
// https://www.goatcounter.com and put its code here, e.g. 'sergrigoryan03'
// for https://sergrigoryan03.goatcounter.com. Empty disables analytics.
const GOATCOUNTER_CODE = '';

function goatCounter(code) {
  return {
    name: 'goatcounter',
    apply: 'build',
    transformIndexHtml() {
      if (!code) return [];
      return [{
        tag: 'script',
        attrs: { 'data-goatcounter': `https://${code}.goatcounter.com/count`, async: true, src: 'https://gc.zgo.at/count.js' },
        injectTo: 'body',
      }];
    },
  };
}

// Served from the root of https://sergrigoryan03.github.io, so the default base '/' applies.
export default defineConfig({
  plugins: [react(), goatCounter(GOATCOUNTER_CODE)],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});

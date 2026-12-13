import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true,
    port: 5173,
    open: false,
  },
  preview: {
    host: true,
    port: 4173,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        stepup: resolve(__dirname, 'stepup.html'),
        swp: resolve(__dirname, 'swp.html'),
        elss: resolve(__dirname, 'elss.html'),
        xirr: resolve(__dirname, 'xirr.html'),
        compare: resolve(__dirname, 'compare.html'),
        quiz: resolve(__dirname, 'quiz.html'),
        delay: resolve(__dirname, 'delay.html'),
        wealth: resolve(__dirname, 'wealth.html'),
        lumpsum: resolve(__dirname, 'lumpsum.html'),
        emi: resolve(__dirname, 'emi.html'),
        hv: resolve(__dirname, 'hv.html'),
        about: resolve(__dirname, 'aboutus.html'),
        contact: resolve(__dirname, 'contactus.html'),
        privacy: resolve(__dirname, 'privacy-policy.html'),
        terms: resolve(__dirname, 'terms-and-conditions.html'),
        disclaimer: resolve(__dirname, 'disclaimer-page.html'),
      },
    },
  },
});

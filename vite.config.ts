/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// На GitHub Pages приложение живёт в подпапке /react-private-routes/
export default defineConfig({
  plugins: [react()],
  base: process.env.GH_PAGES ? '/react-private-routes/' : '/',
  test: { environment: 'jsdom', globals: true },
});

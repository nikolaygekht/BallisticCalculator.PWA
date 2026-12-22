import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// The app lives under /bc/ (D-010): dev, build and preview all serve it there.
export default defineConfig({
  base: '/bc/',
  plugins: [svelte()],
});

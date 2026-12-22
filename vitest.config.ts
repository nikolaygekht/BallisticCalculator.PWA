import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'node',
          include: ['app/test/unit/**/*.test.ts'],
        },
      },
      {
        // Components in jsdom. svelteTesting: Svelte's browser build, and cleanup after each test.
        plugins: [svelte(), svelteTesting()],
        test: {
          name: 'integration',
          environment: 'jsdom',
          include: ['app/test/integration/**/*.test.ts'],
          exclude: ['app/test/integration/**/*.node.test.ts'],
        },
      },
      {
        // The calculator port against the real package: Node, which resolves the package's node build.
        test: {
          name: 'integration-node',
          environment: 'node',
          include: ['app/test/integration/**/*.node.test.ts'],
        },
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['app/src/**'],
    },
  },
});

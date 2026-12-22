import { defineConfig, devices } from '@playwright/test';

// The built app, served as it is published: under /bc/ (D-010). The server is given the path itself
// (--base), not the build's base from app/vite.config.ts: a build made for any other path then fails
// here, as it would on the site.
// Not Vite's default 4173: Windows (Hyper-V / WinNAT) reserves blocks of ports and once took 4173
// (`netsh interface ipv4 show excludedportrange protocol=tcp`); 6173 is outside them and outside
// Vite's dev ports.
const port = 6173;
const path = '/bc/';

// The two reference layouts (D-005) in the two tested engines (D-007).
const sizes = {
  phone: { width: 390, height: 844 },
  desktop: { width: 1440, height: 900 },
};
const engines = {
  chromium: devices['Desktop Chrome'],
  webkit: devices['Desktop Safari'],
};

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: { baseURL: `http://localhost:${port}${path}` },
  projects: Object.entries(engines).flatMap(([engine, device]) =>
    Object.entries(sizes).map(([size, viewport]) => ({ name: `${engine}-${size}`, use: { ...device, viewport } })),
  ),
  webServer: {
    command: `npx vite preview --base ${path} --port ${port} --strictPort`,
    cwd: '../app',
    url: `http://localhost:${port}${path}`,
    reuseExistingServer: false,
  },
});

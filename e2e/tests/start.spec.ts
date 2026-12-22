import { expect, test } from '@playwright/test';

// The built app from /bc/: it loads the library's wasm and shows what the library computed.
test('the start page shows the library-computed reference drop', async ({ page }) => {
  const failedRequests: string[] = [];
  const consoleErrors: string[] = [];
  page.on('requestfailed', (request) => failedRequests.push(request.url()));
  page.on('response', (response) => {
    if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`);
  });
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto('./');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ballistic Calculator');
  await expect(page).toHaveTitle('Ballistic Calculator');
  // examples/expected/trajectory.txt (nikolaygekht/BallisticCalculator.Rust), the 500 yd row: -61.5 in
  await expect(page.getByRole('status', { name: 'Reference drop at 500 yd, in' })).toHaveText('-61.5');
  expect(failedRequests).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

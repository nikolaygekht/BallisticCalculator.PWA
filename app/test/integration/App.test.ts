import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import App from '../../src/App.svelte';

describe('App', () => {
  it('heading_isTheAppsNameFromTheTable', () => {
    render(App, { referenceDrop: -61.4734 });
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Ballistic Calculator');
  });

  it('referenceDrop_isShownToATenthOfAnInch', () => {
    render(App, { referenceDrop: -61.4734 });
    expect(screen.getByRole('status', { name: 'Reference drop at 500 yd, in' }).textContent).toBe('-61.5');
  });
});

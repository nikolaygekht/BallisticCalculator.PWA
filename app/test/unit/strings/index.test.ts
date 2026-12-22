import { describe, expect, it } from 'vitest';
import { t } from '../../../src/strings';

describe('the string table', () => {
  // The app's name, 001-skeleton DESIGN.md §Decisions.
  it('appTitle_isTheAppsName', () => {
    expect(t('app.title')).toBe('Ballistic Calculator');
  });
});

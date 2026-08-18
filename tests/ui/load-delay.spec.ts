import { expect, test } from '@playwright/test';
import { LoadDelayPage } from '../../src/pages/LoadDelayPage';

test.describe('Load Delay', () => {
  test('button becomes visible and usable once the delayed page load finishes', async ({
    page,
  }) => {
    const loadDelayPage = new LoadDelayPage(page);
    await loadDelayPage.goto();

    // The full page (including this button) is delayed server-side, so give
    // this single assertion extra headroom instead of relying on the default.
    await expect(loadDelayPage.delayedButton).toBeVisible({ timeout: 20_000 });
    await expect(loadDelayPage.delayedButton).toBeEnabled();
  });
});

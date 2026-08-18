import { expect, test } from '@playwright/test';
import { AutoWaitPage } from '../../src/pages/AutoWaitPage';

test.describe('Auto Wait', () => {
  test('relies on built-in actionability waiting for a delayed, resizing, initially-disabled button', async ({
    page,
  }) => {
    const autoWaitPage = new AutoWaitPage(page);
    await autoWaitPage.goto();

    await expect(autoWaitPage.triggerButton).toBeEnabled();

    // No manual waits/sleeps: Playwright retries the click until #newButton
    // is attached, visible, stable and enabled.
    await autoWaitPage.triggerAndClickNewButton();

    await expect(autoWaitPage.newButton).toBeVisible();
    await expect(autoWaitPage.newButton).toBeEnabled();
  });
});

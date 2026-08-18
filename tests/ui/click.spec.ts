import { expect, test } from '@playwright/test';
import { ClickPage } from '../../src/pages/ClickPage';

test.describe('Click', () => {
  test('clicks the button despite an interfering overlay appearing on load', async ({ page }) => {
    const clickPage = new ClickPage(page);
    await clickPage.goto();

    await expect(clickPage.badButton).toBeVisible();
    await expect(clickPage.badButton).toBeEnabled();

    // Playwright's actionability checks retry automatically if a transient
    // overlay intercepts the click, so no fixed sleep is required here.
    await clickPage.click();

    // The click must have resolved without navigating away or throwing.
    await expect(page).toHaveURL(/\/click$/);
  });
});

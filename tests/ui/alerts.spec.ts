import { expect, test } from '@playwright/test';
import { AlertsPage } from '../../src/pages/AlertsPage';

test.describe('Alerts', () => {
  test('accepts a native alert dialog and reads its message', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    const message = await alertsPage.triggerAndAcceptAlert();

    expect(message.length).toBeGreaterThan(0);
  });

  test('accepting a confirm dialog reports success on the page', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerConfirm(true);

    await expect(alertsPage.resultLabel).toContainText(/ok/i);
  });

  test('dismissing a confirm dialog reports cancellation on the page', async ({ page }) => {
    const alertsPage = new AlertsPage(page);
    await alertsPage.goto();

    await alertsPage.triggerConfirm(false);

    await expect(alertsPage.resultLabel).toContainText(/cancel/i);
  });
});

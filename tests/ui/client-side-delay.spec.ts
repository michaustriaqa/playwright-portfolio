import { expect, test } from '@playwright/test';
import { ClientSideDelayPage } from '../../src/pages/ClientSideDelayPage';

test.describe('Client Side Delay', () => {
  test('shows the client-calculated result after the delay elapses', async ({ page }) => {
    const clientSideDelayPage = new ClientSideDelayPage(page);
    await clientSideDelayPage.goto();

    await clientSideDelayPage.triggerProcessing();

    await expect(clientSideDelayPage.resultLabel).toBeVisible({ timeout: 20_000 });
    await expect(clientSideDelayPage.resultLabel).toHaveText('Data calculated on the client side.');
  });
});

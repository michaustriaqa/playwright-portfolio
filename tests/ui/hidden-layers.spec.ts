import { expect, test } from '@playwright/test';
import { HiddenLayersPage } from '../../src/pages/HiddenLayersPage';

test.describe('Hidden Layers', () => {
  test('clicking the green button hides it via an overlapping layer swap', async ({ page }) => {
    const hiddenLayersPage = new HiddenLayersPage(page);
    await hiddenLayersPage.goto();

    await expect(hiddenLayersPage.greenButton).toBeVisible();
    await hiddenLayersPage.clickGreenButton();

    await expect(hiddenLayersPage.greenButton).toBeHidden();
  });
});

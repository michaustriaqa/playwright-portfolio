import { expect, test } from '@playwright/test';
import { AjaxDataPage } from '../../src/pages/AjaxDataPage';

test.describe('AJAX Data', () => {
  test('triggers an AJAX request and asserts the loaded content text', async ({ page }) => {
    const ajaxDataPage = new AjaxDataPage(page);
    await ajaxDataPage.goto();

    await ajaxDataPage.triggerRequest();

    await expect(ajaxDataPage.loadedContent).toBeVisible({ timeout: 20_000 });
    await expect(ajaxDataPage.loadedContent).toHaveText('Data loaded with AJAX get request.');
  });
});

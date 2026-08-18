import { expect, test } from '@playwright/test';
import { DynamicIdPage } from '../../src/pages/DynamicIdPage';

test.describe('Dynamic ID', () => {
  test('button is located and clickable by role/name despite a changing id attribute', async ({
    page,
  }) => {
    const dynamicIdPage = new DynamicIdPage(page);
    await dynamicIdPage.goto();

    await expect(dynamicIdPage.button).toBeVisible();
    await expect(dynamicIdPage.button).toBeEnabled();

    const idBeforeReload = await dynamicIdPage.getButtonId();
    expect(idBeforeReload, 'button should render with a generated id').toBeTruthy();

    await page.reload();
    const idAfterReload = await dynamicIdPage.getButtonId();

    expect(idAfterReload, 'id should regenerate on every load').not.toBe(idBeforeReload);

    // The role/name-based locator must still resolve after the id changed.
    await expect(dynamicIdPage.button).toBeVisible();
    await dynamicIdPage.click();
  });
});

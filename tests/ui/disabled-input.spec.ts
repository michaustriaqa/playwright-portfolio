import { expect, test } from '@playwright/test';
import { DisabledInputPage } from '../../src/pages/DisabledInputPage';

test.describe('Disabled Input', () => {
  test('input starts disabled and becomes fillable once it is enabled', async ({ page }) => {
    const disabledInputPage = new DisabledInputPage(page);
    await disabledInputPage.goto();

    await expect(disabledInputPage.input).toBeDisabled();

    // Playwright's fill() auto-waits for the element to become enabled.
    await disabledInputPage.fillOnceEnabled('now editable');

    await expect(disabledInputPage.input).toBeEnabled();
    await expect(disabledInputPage.input).toHaveValue('now editable');
  });
});

import { expect, test } from '@playwright/test';
import { TextInputPage } from '../../src/pages/TextInputPage';

test.describe('Text Input', () => {
  test('renames the button to the value typed into the input field', async ({ page }) => {
    const textInputPage = new TextInputPage(page);
    await textInputPage.goto();

    const newName = 'Automation Portfolio';
    await textInputPage.renameButton(newName);

    await expect(textInputPage.updatingButton).toHaveText(newName);
  });
});

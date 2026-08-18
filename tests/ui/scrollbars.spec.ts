import { expect, test } from '@playwright/test';
import { ScrollbarsPage } from '../../src/pages/ScrollbarsPage';

test.describe('Scrollbars', () => {
  test('scrolls the hidden button into view before clicking it', async ({ page }) => {
    const scrollbarsPage = new ScrollbarsPage(page);
    await scrollbarsPage.goto();

    const boxBefore = await scrollbarsPage.hidingButton.boundingBox();

    await scrollbarsPage.clickHidingButton();

    const boxAfter = await scrollbarsPage.hidingButton.boundingBox();
    expect(boxAfter, 'button must have a real position once scrolled into view').not.toBeNull();
    // The scroll must have moved the button within the container's viewport.
    expect(boxAfter).not.toEqual(boxBefore);
    await expect(scrollbarsPage.hidingButton).toBeEnabled();
  });
});

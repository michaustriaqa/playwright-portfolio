import { expect, test } from '@playwright/test';
import { MouseOverPage } from '../../src/pages/MouseOverPage';

test.describe('Mouse Over', () => {
  test('hovering before clicking increments the counter, defeating the click-blocking overlay', async ({
    page,
  }) => {
    const mouseOverPage = new MouseOverPage(page);
    await mouseOverPage.goto();

    const initialCount = await mouseOverPage.getClickCount();
    expect(initialCount).toBe(0);

    await mouseOverPage.hoverAndClickFirstLink(3);

    const finalCount = await mouseOverPage.getClickCount();
    expect(finalCount).toBe(initialCount + 3);
  });
});

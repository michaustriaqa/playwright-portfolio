import { expect, test } from '@playwright/test';
import { AnimatedButtonPage } from '../../src/pages/AnimatedButtonPage';

test.describe('Animated Button', () => {
  test('waits for the button to stop moving before clicking it', async ({ page }) => {
    const animatedButtonPage = new AnimatedButtonPage(page);
    await animatedButtonPage.goto();

    await expect(animatedButtonPage.animatedButton).toBeVisible();

    // Playwright's actionability checks (including "element is stable") must
    // pass before the click is dispatched; assert the position is settled by
    // comparing two samples once the click has resolved.
    await animatedButtonPage.click();

    const boxA = await animatedButtonPage.getBoundingBox();
    await page.waitForTimeout(200);
    const boxB = await animatedButtonPage.getBoundingBox();

    expect(boxA).not.toBeNull();
    expect(boxB).not.toBeNull();
    expect(boxA?.x).toBeCloseTo(boxB?.x ?? NaN, 0);
    expect(boxA?.y).toBeCloseTo(boxB?.y ?? NaN, 0);
  });
});

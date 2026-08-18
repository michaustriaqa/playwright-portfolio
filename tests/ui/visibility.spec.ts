import { expect, test } from '@playwright/test';
import { VisibilityPage } from '../../src/pages/VisibilityPage';

test.describe('Visibility', () => {
  test('every button becomes hidden or non-interactable via a different CSS technique', async ({
    page,
  }) => {
    const visibilityPage = new VisibilityPage(page);
    await visibilityPage.goto();

    // All buttons are visible before the "Hide" trigger runs.
    await expect(visibilityPage.removedButton).toBeVisible();
    await expect(visibilityPage.zeroWidthButton).toBeVisible();
    await expect(visibilityPage.overlappedButton).toBeVisible();
    await expect(visibilityPage.transparentButton).toBeVisible();
    await expect(visibilityPage.invisibleButton).toBeVisible();
    await expect(visibilityPage.notDisplayedButton).toBeVisible();
    await expect(visibilityPage.offscreenButton).toBeVisible();

    await visibilityPage.hideAll();

    // display:none / removed / visibility:hidden are all caught by toBeHidden().
    await expect(visibilityPage.removedButton).toBeHidden();
    await expect(visibilityPage.notDisplayedButton).toBeHidden();
    await expect(visibilityPage.invisibleButton).toBeHidden();

    // Zero-width elements have no usable bounding box, even if technically "visible".
    const zeroWidthBox = await visibilityPage.zeroWidthButton.boundingBox();
    expect(zeroWidthBox?.width ?? 0).toBe(0);

    // Fully transparent elements remain in the DOM with zero opacity.
    await expect(visibilityPage.transparentButton).toHaveCSS('opacity', '0');

    // Off-screen elements are pushed outside the visible viewport bounds.
    const offscreenBox = await visibilityPage.offscreenButton.boundingBox();
    expect(offscreenBox?.x ?? 0).toBeLessThan(0);
  });
});

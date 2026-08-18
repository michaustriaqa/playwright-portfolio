import { expect, test } from '@playwright/test';
import { ProgressBarPage } from '../../src/pages/ProgressBarPage';

test.describe('Progress Bar', () => {
  test('stops the progress bar once it reaches the target percentage', async ({ page }) => {
    const progressBarPage = new ProgressBarPage(page);
    await progressBarPage.goto();

    const target = 75;
    const stoppedAt = await progressBarPage.stopAtOrAbove(target);

    expect(stoppedAt).toBeGreaterThanOrEqual(target);

    await expect(progressBarPage.resultLabel).toBeVisible();
    const resultValue = await progressBarPage.getResultValue();

    expect(resultValue).toBeGreaterThanOrEqual(target);
    expect(resultValue).toBeLessThanOrEqual(100);
    // The reported result should reflect the same moment the bar was stopped.
    expect(Math.abs(resultValue - stoppedAt)).toBeLessThanOrEqual(5);
  });
});

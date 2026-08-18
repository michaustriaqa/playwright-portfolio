import { expect, test } from '@playwright/test';
import { OverlappedElementPage } from '../../src/pages/OverlappedElementPage';

test.describe('Overlapped Element', () => {
  test('fills the field that becomes visually overlapped after scrolling', async ({ page }) => {
    const overlappedElementPage = new OverlappedElementPage(page);
    await overlappedElementPage.goto();

    await overlappedElementPage.fillName('Portfolio Tester');
    await expect(overlappedElementPage.nameInput).toHaveValue('Portfolio Tester');

    await overlappedElementPage.fillOverlappedId('12345');
    await expect(overlappedElementPage.idInput).toHaveValue('12345');
  });
});

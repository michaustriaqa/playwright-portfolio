import { expect, test } from '@playwright/test';
import { ClassAttributePage } from '../../src/pages/ClassAttributePage';

test.describe('Class Attribute', () => {
  test('identifies the primary button by an exact class match, not a substring match', async ({
    page,
  }) => {
    const classAttributePage = new ClassAttributePage(page);
    await classAttributePage.goto();

    await expect(classAttributePage.allButtons).toHaveCount(3);

    // Exactly one button must carry the single "btn-primary" class value.
    await expect(classAttributePage.primaryButton).toHaveCount(1);
    await expect(classAttributePage.primaryButton).toHaveClass('btn-primary');

    await classAttributePage.clickPrimary();
  });
});
